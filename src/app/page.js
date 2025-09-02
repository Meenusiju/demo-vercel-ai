'use client';

import { useState } from 'react';
import { useChat } from '@ai-sdk/react';
import styles from './page.module.css';

export default function Page() {
  const { messages, status, sendMessage } = useChat();
  const [input, setInput] = useState('');
  const handleSubmit = e => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({ text: input });
    setInput('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.messages}>
        {messages.map(message => (
          <div
            key={message.id}
            className={
              message.role === 'user'
                ? styles.messageRowUser
                : styles.messageRowAssistant
            }
          >
            <div
              className={
                message.role === 'user'
                  ? styles.bubbleUser
                  : styles.bubbleAssistant
              }
            >
              {message.parts.map((part, index) => {
                switch (part.type) {
                  case 'text':
                    return <span key={index}>{part.text}</span>;
                  default:
                    return null;
                }
              })}
            </div>
          </div>
        ))}
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          value={input}
          placeholder="Type your message…"
          onChange={e => setInput(e.target.value)}
        />
        <button
          className={styles.button}
          type="submit"
          disabled={status !== 'ready'}
        >
          Send
        </button>
      </form>
    </div>
      );
}