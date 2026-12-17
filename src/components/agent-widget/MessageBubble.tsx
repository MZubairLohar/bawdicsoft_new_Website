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
};

type Props = {
  message: ChatMessage;
  agent: Agent;
};

export default function MessageBubble({ message, agent }: Props) {
  const isAgent = message.role === 'agent';
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: isAgent ? 'flex-start' : 'flex-end',
        gap: 8,
        marginBottom: 14,
      }}
    >
      {isAgent && (
        <div style={{ width: 28, height: 28, flexShrink: 0, borderRadius: '50%', overflow: 'hidden', background: '#143B5E' }}>
          <AgentAvatar agent={agent} size={28} />
        </div>
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: isAgent ? 'flex-start' : 'flex-end',
          maxWidth: '80%',
        }}
      >
        <div
          style={{
            padding: '10px 14px',
            background: '#143B5E',
            color: '#FFFFFF',
            borderRadius: isAgent ? '4px 14px 14px 14px' : '14px 4px 14px 14px',
            fontSize: 13.5,
            lineHeight: 1.55,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {message.text}
        </div>
        <div style={{ marginTop: 4, fontSize: 10.5, color: 'rgba(255,255,255,0.65)' }}>{time}</div>
      </div>
    </div>
  );
}