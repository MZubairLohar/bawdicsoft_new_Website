'use client';

import React, { useEffect, useRef, useState, KeyboardEvent } from 'react';

type Props = {
  onSend: (text: string) => void;
  /** Blocks sending, not typing, so the next message can be written while a reply arrives. */
  disabled?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
};

export default function ChatInput({
  onSend,
  disabled = false,
  placeholder = 'Type a message',
  autoFocus = false,
}: Props) {
  const [value, setValue] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !disabled;

  useEffect(() => {
    // On touch screens this would open the on-screen keyboard over the welcome.
    if (autoFocus && window.matchMedia('(hover: hover)').matches) field.current?.focus();
  }, [autoFocus]);

  // Grow with the text, up to the max-height in chat.css
  useEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = '';
    if (value) el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
    field.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ci">
      <div className="ci-box">
        <textarea
          ref={field}
          rows={1}
          maxLength={2000}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label="Your message"
          enterKeyHint="send"
        />
        <button type="button" onClick={handleSend} disabled={!canSend} aria-label="Send message">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path d="M9 15V3M4 8l5-5 5 5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
