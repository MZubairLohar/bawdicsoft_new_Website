'use client';

import React, { useEffect, useRef } from 'react';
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
};

const QUICK_REPLIES = ['AI Solutions', 'Blockchain', 'Book a Call'];

const CSS = `
  .cw { position: fixed; z-index: 9999; display: flex; flex-direction: column; overflow: hidden; background: #0F2644; color: #fff;
        right: 24px; bottom: 24px; width: 380px; height: 620px; max-height: calc(100vh - 48px);
        border-radius: 16px; border: 1px solid rgba(255,255,255,.12); box-shadow: 0 20px 50px rgba(11,21,48,.4);
        animation: cw-in .22s ease-out; }
  .cw.cw-mobile { inset: 0; width: 100%; height: 100%; max-height: none; border: 0; border-radius: 0; }
  @keyframes cw-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }

  .cw-head { display: flex; align-items: center; gap: 12px; flex-shrink: 0; background: #0B1530;
             padding: calc(14px + env(safe-area-inset-top, 0px)) 14px 14px 16px; border-bottom: 1px solid rgba(255,255,255,.1); }
  .cw-avatar { position: relative; flex-shrink: 0; width: 40px; height: 40px; }
  .cw-face { width: 40px; height: 40px; overflow: hidden; border-radius: 50%; background: #143B5E; }
  .cw-face > *, .cw-face img { border-radius: 50% !important; }
  .cw-dot { position: absolute; right: 0; bottom: 0; width: 11px; height: 11px; border-radius: 50%; background: #22C55E; border: 2px solid #0B1530; }
  .cw-who { flex: 1; min-width: 0; }
  .cw-name { font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cw-status { margin-top: 2px; font-size: 12px; opacity: .7; }
  .cw-icon { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; padding: 0; border: 0;
             border-radius: 50%; background: transparent; color: #fff; cursor: pointer; }
  .cw-icon:hover { background: #143B5E; }

  .cw-body { flex: 1; min-height: 0; overflow-y: auto; padding: 18px 14px 6px; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,.2) transparent; }
  .cw-welcome { text-align: center; padding: 36px 24px; }
  .cw-welcome h3 { margin: 0 0 6px; font-size: 18px; font-weight: 600; color: #fff; }
  .cw-welcome p { margin: 0; font-size: 13px; line-height: 1.5; opacity: .75; }

  .cw-chips { display: flex; gap: 8px; overflow-x: auto; flex-shrink: 0; padding: 8px 14px; scrollbar-width: none; }
  .cw-chip { white-space: nowrap; padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,.3);
             background: transparent; color: #fff; font-size: 12.5px; cursor: pointer; }
  .cw-chip:hover { background: #143B5E; }

  .cw-typing { display: inline-flex; gap: 5px; margin: 0 0 14px 36px; padding: 13px 15px; background: #143B5E; border-radius: 14px 14px 14px 4px; }
  .cw-typing i { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: cw-blink 1s infinite; }
  .cw-typing i:nth-child(2) { animation-delay: .15s; }
  .cw-typing i:nth-child(3) { animation-delay: .3s; }
  @keyframes cw-blink { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }

  .cw button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .cw, .cw-typing i { animation: none; } }
`;

export default function ChatWindow({
  agent,
  messages,
  isTyping,
  onSend,
  onClear,
  onClose,
  isMobile,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Quick replies sirf shuru mein dikhengi
  const showQuickReplies = messages.length <= 1 && !isTyping;

  return (
    <div className={isMobile ? 'cw cw-mobile' : 'cw'} role="dialog" aria-label={`Chat with ${agent.name}`}>
      <style>{CSS}</style>

      <header className="cw-head">
        <div className="cw-avatar">
          <div className="cw-face">
            <AgentAvatar agent={agent} size={40} />
          </div>
          <span className="cw-dot" />
        </div>
        <div className="cw-who">
          <div className="cw-name">{agent.name}</div>
          <div className="cw-status">Online</div>
        </div>
        <button type="button" className="cw-icon" onClick={onClear} aria-label="Clear chat" title="Clear chat">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6" />
          </svg>
        </button>
        <button type="button" className="cw-icon" onClick={onClose} aria-label="Close chat" title="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M6 18L18 6" />
          </svg>
        </button>
      </header>

      <div ref={scrollRef} className="cw-body">
        {messages.length === 0 && (
          <div className="cw-welcome">
            <h3>Hi, I’m {agent.firstName}</h3>
            <p>Ask me about our services, or choose a topic below.</p>
          </div>
        )}

        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} agent={agent} />
        ))}

        {isTyping && (
          <div className="cw-typing" role="status" aria-label={`${agent.name} is typing`}>
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      {showQuickReplies && (
        <div className="cw-chips">
          {QUICK_REPLIES.map((q) => (
            <button type="button" key={q} className="cw-chip" onClick={() => onSend(q)}>
              {q}
            </button>
          ))}
        </div>
      )}

      <ChatInput onSend={onSend} disabled={isTyping} />
    </div>
  );
}