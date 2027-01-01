'use client';

import React, { useEffect, useRef } from 'react';
import { LogoMark } from '@/components/site/Logo';
import MessageBubble, { ChatMessage } from './MessageBubble';
import ChatInput from './ChatInput';
import AgentAvatar from './AgentAvatar';
import type { Agent } from '@/lib/agents';

type Props = {
  agent: Agent;
  messages: ChatMessage[];
  isTyping: boolean;
  onSend: (text: string) => void;
  onClear: () => void;
  onClose: () => void;
  isMobile: boolean;
  /** True when the visitor opened the chat. An automatic opening must not take the focus. */
  autoFocus: boolean;
};

// `label` is what the visitor taps, `short` the chip under a proactive message,
// `message` what is sent to the assistant.
const TOPICS = [
  { label: 'An AI agent or chatbot', short: 'AI agents', message: 'What AI solutions and chatbots do you build?' },
  { label: 'A blockchain product', short: 'Blockchain', message: 'Tell me about your blockchain and smart contract development.' },
  { label: 'A web, mobile or SaaS app', short: 'Apps and SaaS', message: 'I want to build a web, mobile or SaaS app. How can you help?' },
  { label: 'Book a free call', short: 'Book a call', message: 'I would like to book a free call.' },
];

// "Mon 4 Jan, 9:00 AM (Karachi time)" -> day, time, zone
const SLOT = /^(.+), (\d{1,2}:\d{2} [AP]M) \((.+)\)$/;

function SlotButtons({ options, onPick }: { options: string[]; onPick: (option: string) => void }) {
  const zone = SLOT.exec(options[0])?.[3];
  return (
    <div className="cw-slots" role="group" aria-label="Open call times">
      {options.map((option) => {
        const slot = SLOT.exec(option);
        return (
          <button type="button" key={option} onClick={() => onPick(option)} aria-label={option}>
            <span>{slot ? slot[1] : option}</span>
            {slot && <strong>{slot[2]}</strong>}
          </button>
        );
      })}
      {zone && <small>Shown in {zone}</small>}
    </div>
  );
}

export default function ChatWindow({
  agent,
  messages,
  isTyping,
  onSend,
  onClear,
  onClose,
  isMobile,
  autoFocus,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isEmpty = messages.length === 0 && !isTyping;

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, isTyping]);

  // After a proactive opening message, until the visitor answers
  const showChips = messages.length === 1 && messages[0].role === 'agent' && !isTyping;

  // Only under the latest message, so an old time can't be picked by mistake
  const slots = (!isTyping && messages[messages.length - 1]?.options) || [];

  return (
    <div
      className={isMobile ? 'cw cw-mobile' : 'cw'}
      role="dialog"
      aria-label={`Chat with ${agent.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
    >
      <header className="cw-head">
        <AgentAvatar agent={agent} size={42} />
        <div className="cw-who">
          <div className="cw-name">{agent.name}</div>
          <div className="cw-role">From BawdicSoft</div>
        </div>
        {messages.length > 0 && (
          <button type="button" className="cw-icon" onClick={onClear} aria-label="Start a new chat" title="Start a new chat">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M3 3v4h4M3.4 7A6 6 0 1 1 3 10.5" />
            </svg>
          </button>
        )}
        <button type="button" className="cw-icon" onClick={onClose} aria-label="Close chat" title="Close">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M4 4l10 10M14 4 4 14" />
          </svg>
        </button>
      </header>

      <div ref={scrollRef} className="cw-body">
        {isEmpty && (
          <>
            <div className="cw-hello">
              <LogoMark className="" />
              <h2>
                <span>Hi, I’m {agent.firstName}.</span>
                What are you building?
              </h2>
              <p>Describe your idea, or pick a place to start.</p>
            </div>
            <ul className="cw-topics">
              {TOPICS.map((topic) => (
                <li key={topic.label}>
                  <button type="button" onClick={() => onSend(topic.message)}>
                    {topic.label}
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                      <path d="M3 9h12M10 4l5 5-5 5" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="cw-log" role="log" aria-live="polite" hidden={isEmpty}>
          {messages.map((m) => (
            <MessageBubble key={m.id} message={m} agent={agent} />
          ))}

          {slots.length > 0 && <SlotButtons options={slots} onPick={onSend} />}

          {isTyping && (
            <div className="cw-msg" role="status" aria-label={`${agent.firstName} is typing`}>
              <AgentAvatar agent={agent} size={30} />
              <div className="cw-bubble cw-typing">
                <i />
                <i />
                <i />
              </div>
            </div>
          )}
        </div>
      </div>

      {showChips && (
        <div className="cw-chips">
          {TOPICS.map((topic) => (
            <button type="button" key={topic.label} onClick={() => onSend(topic.message)}>
              {topic.short}
            </button>
          ))}
        </div>
      )}

      <ChatInput onSend={onSend} disabled={isTyping} autoFocus={autoFocus} />
    </div>
  );
}
