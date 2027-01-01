'use client';

import React from 'react';
import AgentAvatar from './AgentAvatar';
import type { Agent } from '@/lib/agents';

export type MessageRole = 'agent' | 'user';

export type ChatMessage = {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: number;
  /** Free call times to show as buttons. Tapping one sends it back exactly as written. */
  options?: string[];
};

type Props = {
  message: ChatMessage;
  agent: Agent;
};

const INLINE = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>()]*[^\s<>().,!?;:'"*])/g;
const BULLET = /^\s*[-*•]\s+/;

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Bold and links: the only inline formatting the assistant is told to use. */
function inline(text: string) {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('[')) {
      const split = part.indexOf('](');
      return <Link key={i} href={part.slice(split + 2, -1)}>{part.slice(1, split)}</Link>;
    }
    return <Link key={i} href={part}>{part.replace(/^https?:\/\/(www\.)?/, '')}</Link>;
  });
}

/** Turns a plain-text reply into paragraphs and bullet lists. */
function AgentText({ text }: { text: string }) {
  const blocks: { list: boolean; lines: string[] }[] = [];
  let open = false;
  for (const line of text.split('\n')) {
    if (!line.trim()) {
      open = false;
      continue;
    }
    const list = BULLET.test(line);
    const last = blocks[blocks.length - 1];
    if (last && last.list === list && (open || list)) last.lines.push(line);
    else blocks.push({ list, lines: [line] });
    open = true;
  }

  return blocks.map((block, i) =>
    block.list ? (
      <ul key={i}>
        {block.lines.map((line, j) => (
          <li key={j}>{inline(line.replace(BULLET, ''))}</li>
        ))}
      </ul>
    ) : (
      <p key={i} style={{ whiteSpace: 'pre-wrap' }}>{inline(block.lines.join('\n'))}</p>
    ),
  );
}

export default function MessageBubble({ message, agent }: Props) {
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });

  if (message.role === 'user') {
    return (
      <div className="cw-msg cw-msg-user">
        <div className="cw-bubble">{message.text}</div>
        <span className="cw-time">{time}</span>
      </div>
    );
  }

  return (
    <div className="cw-msg">
      <div style={{ flex: 'none' }} aria-hidden="true">
        <AgentAvatar agent={agent} size={30} />
      </div>
      <div>
        <div className="cw-bubble">
          <AgentText text={message.text} />
        </div>
        <span className="cw-time">{time}</span>
      </div>
    </div>
  );
}
