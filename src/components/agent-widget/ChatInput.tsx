'use client';

import React, { useState, KeyboardEvent } from 'react';

type Props = {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

export default function ChatInput({
  onSend,
  disabled = false,
  placeholder = 'Type a message...',
}: Props) {
  const [value, setValue] = useState('');
  const canSend = value.trim().length > 0 && !disabled;

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ci">
      <style>{`
        .ci { flex-shrink: 0; background: #0F2644; padding: 8px 12px calc(12px + env(safe-area-inset-bottom, 0px)); }
        .ci-box { display: flex; align-items: center; gap: 8px; padding: 5px 5px 5px 16px; background: #0B1530;
                  border: 1px solid rgba(255,255,255,.18); border-radius: 999px; }
        .ci-box:focus-within { border-color: rgba(255,255,255,.6); }
        .ci input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: #fff; font-size: 16px; padding: 7px 0; }
        .ci input::placeholder { color: rgba(255,255,255,.55); font-size: 13.5px; }
        .ci button { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; flex-shrink: 0;
                     padding: 0; border: 0; border-radius: 50%; background: #143B5E; color: #fff; cursor: pointer; }
        .ci button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .ci button:disabled { opacity: .5; cursor: not-allowed; }
      `}</style>
      <div className="ci-box">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={placeholder}
        />
        <button type="button" onClick={handleSend} disabled={!canSend} aria-label="Send message">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}