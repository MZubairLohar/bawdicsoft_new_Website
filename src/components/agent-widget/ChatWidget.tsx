'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import ChatWindow from './ChatWindow';
import AgentAvatar from './AgentAvatar';
import { Agent, getOrAssignAgent, personalize } from '@/lib/agents';
import { ChatMessage } from './MessageBubble';
import { useVisitorTracking } from '@/lib/tracking/useVisitorTracking';
import { INTENT_THRESHOLD_FIRE, isMaxIntent } from '@/lib/tracking/intentEngine';
import { archivo } from '@/styles/fonts';
import './chat.css';

const AUTO_OPEN_DELAY_MS = 1500;
// Chatbot backend conversation id, kept per browser tab so history survives page navigation.
const SESSION_KEY = 'bawdic_chat_session_id';

function loadSessionId(): string | null {
  try {
    return sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

function saveSessionId(id: string | null) {
  try {
    if (id) sessionStorage.setItem(SESSION_KEY, id);
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage blocked */
  }
}

function makeId() {
  return `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export default function ChatWidget() {
  const pathname = usePathname();
  const { intent, visitorId } = useVisitorTracking();

  const [isOpen, setIsOpen] = useState(false);
  // A reply arrived while the chat was closed
  const [hasUnread, setHasUnread] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // The assistant this visitor is paired with (assigned once, remembered in the browser)
  const [agent, setAgent] = useState<Agent | null>(null);
  const agentRef = useRef<Agent | null>(null);
  const chatRequestIdRef = useRef(0);
  // Backend session id: the chatbot keeps the conversation history under it.
  const sessionIdRef = useRef<string | null>(null);

  const isOpenRef = useRef(false);
  const launcherRef = useRef<HTMLButtonElement>(null);
  // Move the focus only when the visitor opened or closed the chat themselves.
  const byVisitorRef = useRef(false);

  const autoOpenFiredRef = useRef(false);
  const backendTriggerFiredRef = useRef(false);

  // Assign / restore this visitor's assistant
  useEffect(() => {
    const a = getOrAssignAgent();
    agentRef.current = a;
    setAgent(a);
    sessionIdRef.current = loadSessionId();
  }, []);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Listen for backend proactive trigger
  useEffect(() => {
    const handler = (e: Event) => {
      if (backendTriggerFiredRef.current) return;

      const customEvent = e as CustomEvent<{ message: string; page: string }>;
      const { message } = customEvent.detail || {};
      if (!message) return;

      backendTriggerFiredRef.current = true;
      setIsOpen(true);

      setMessages([
        {
          id: makeId(),
          role: 'agent',
          text: agentRef.current ? personalize(message, agentRef.current) : message,
          timestamp: Date.now(),
        },
      ]);
    };

    window.addEventListener('bawdic:proactive-trigger', handler);
    return () => window.removeEventListener('bawdic:proactive-trigger', handler);
  }, []);

  // Auto-open on Hot intent
  useEffect(() => {
    if (autoOpenFiredRef.current) return;
    if (backendTriggerFiredRef.current) return;

    if (intent.score >= INTENT_THRESHOLD_FIRE) {
      autoOpenFiredRef.current = true;

      setTimeout(() => {
        setIsOpen(true);
      }, isMaxIntent(intent.score) ? 300 : AUTO_OPEN_DELAY_MS);
    }
  }, [intent.score]);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) setHasUnread(false);
    else if (byVisitorRef.current) launcherRef.current?.focus();
  }, [isOpen]);

  const toggle = (open: boolean) => {
    byVisitorRef.current = true;
    setIsOpen(open);
  };

  // Send handler
  const handleSend = async (text: string) => {
    const requestId = chatRequestIdRef.current;
    const userMsg: ChatMessage = {
      id: makeId(),
      role: 'user',
      text,
      timestamp: Date.now(),
    };

    const history = [...messages, userMsg];
    setMessages(history);
    setIsTyping(true);

    try {
      const payload = history.map((m) => ({
        role: m.role === 'agent' ? 'assistant' : 'user',
        content: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payload,
          visitorId,
          sessionId: sessionIdRef.current,
          intentScore: intent.score,
          page: pathname,
          agent: agent ? { id: agent.id, name: agent.name } : undefined,
        }),
      });

      const data = await res.json();

      if (!data.ok || !data.reply) {
        throw new Error(data.error || 'Agent reply failed');
      }

      if (requestId === chatRequestIdRef.current) {
        if (data.sessionId) {
          sessionIdRef.current = data.sessionId;
          saveSessionId(data.sessionId);
        }
        setMessages((prev) => [
          ...prev,
          { id: makeId(), role: 'agent', text: data.reply, timestamp: Date.now(), options: data.options },
        ]);
        if (!isOpenRef.current) setHasUnread(true);
      }
    } catch (err) {
      console.error('Chat error:', err);

      if (requestId !== chatRequestIdRef.current) return;

      const errMsg = err instanceof Error ? err.message : '';
      const isConfigIssue = errMsg.includes('API key') || errMsg.includes('401');

      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          role: 'agent',
          text: isConfigIssue
            ? 'The agent is being set up. Please try again soon or email hello@bawdicsoft.com.'
            : "Sorry, I'm having a connection issue. Please try again in a moment.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      if (requestId === chatRequestIdRef.current) setIsTyping(false);
    }
  };

  const handleClear = () => {
    chatRequestIdRef.current += 1;
    // Start a fresh conversation on the backend too.
    sessionIdRef.current = null;
    saveSessionId(null);
    setMessages([]);
    setIsTyping(false);
  };

  return (
    <div className={`bw ${archivo.variable}`}>
      {isOpen && agent && (
        <ChatWindow
          agent={agent}
          messages={messages}
          isTyping={isTyping}
          onSend={handleSend}
          onClear={handleClear}
          onClose={() => toggle(false)}
          isMobile={isMobile}
          autoFocus={byVisitorRef.current}
        />
      )}

      {!isOpen && agent && (
        <button
          ref={launcherRef}
          type="button"
          className="bw-launch"
          onClick={() => toggle(true)}
          aria-label={`Ask ${agent.firstName}, AI assistant${hasUnread ? ' (new reply)' : ''}`}
        >
          <span className="bw-launch-face">
            <AgentAvatar agent={agent} size={40} />
            <span className="bw-launch-text">
              <strong>Ask {agent.firstName}</strong>
              {/* <small>AI assistant</small> */}
            </span>
          </span>
          <span className="bw-fold" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 3.5h14v10H9L5 17v-3.5H3z" />
            </svg>
          </span>
          {hasUnread && <span className="bw-unread" aria-hidden="true" />}
        </button>
      )}

      {/* Debug meta */}
      <span style={{ display: 'none' }} data-visitor-id={visitorId}>
        intent:{intent.score}
      </span>
    </div>
  );
}
