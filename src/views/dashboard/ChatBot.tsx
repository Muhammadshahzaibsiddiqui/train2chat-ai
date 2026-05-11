"use client";

import type { KeyboardEvent } from "react";
import { useRef, useEffect, useState } from "react";

import TextareaAutosize from "react-textarea-autosize";
import { nanoid } from "nanoid";

import { ChatServices } from "@/services/chat";
import { ChatMessage } from "@/components/chat-message";

type Agent = { id: string; label: string; model: string }

const AGENTS: Agent[] = [
  { id: "groq",   label: "Groq",    model: "Llama 3.1" },
  { id: "openai", label: "ChatGPT", model: "GPT-4o mini" },
  { id: "claude", label: "Claude",  model: "Sonnet 4.6" },
  { id: "ollama", label: "Ollama",  model: "Local" },
]

export default function ChatBot() {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const [allMessages, setAllMessages] = useState<any[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<Agent>(AGENTS[0]);

  useEffect(() => {
    if (allMessages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [allMessages]);

  useEffect(() => {
    const textarea = window.document.querySelector("textarea");

    if (textarea) textarea.focus();
  }, []);

  const handleClearChat = () => setAllMessages([]);

  const handleAgentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const agent = AGENTS.find(a => a.id === e.target.value) ?? AGENTS[0];

    setSelectedAgent(agent);
    setAllMessages([]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentInput = input.trim();

    if (!currentInput) return;

    setIsLoading(true);
    setInput("");

    const optimisticUserMessage = {
      id: nanoid(),
      role: "user",
      text: currentInput,
      message: currentInput,
      content: currentInput,
      createdAt: Date.now(),
      complete: false,
    };

    setAllMessages((prev) => [...prev, optimisticUserMessage]);

    const data = await ChatServices.chat(optimisticUserMessage, selectedAgent.id) as any;

    setAllMessages((prev) =>
      prev.map((msg) =>
        msg.id === optimisticUserMessage.id
          ? { ...msg, answer: data.answer, complete: true }
          : msg
      )
    );
    setIsLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim()) handleSubmit(e as any);
    }
  };

  const handleSuggestion = (text: string) => {
    setInput(text);
    const textarea = window.document.querySelector("textarea");

    if (textarea) textarea.focus();
  };

  return (
    <div className="t2c-chat-container">

      {/* Header */}
      <div className="t2c-chat-header">
        <div className="t2c-chat-header-left">
          <div className="t2c-status-dot" />
          <h1 className="t2c-chat-title">AI Assistant</h1>

          {/* Agent selector */}
          <div className="t2c-agent-wrapper">
            <select
              className="t2c-agent-select"
              value={selectedAgent.id}
              onChange={handleAgentChange}
              aria-label="Select AI agent"
            >
              {AGENTS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label} — {a.model}
                </option>
              ))}
            </select>
          </div>
        </div>

        {allMessages.length > 0 && (
          <button
            onClick={handleClearChat}
            disabled={isLoading}
            className="t2c-clear-btn"
            aria-label="Clear chat"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6M9 6V4h6v2" />
            </svg>
            Clear
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="t2c-messages-area">
        {allMessages.length === 0 ? (
          <div className="t2c-empty-state">
            <div className="t2c-empty-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </div>
            <p className="t2c-empty-title">How can I help you today?</p>
            <p className="t2c-empty-subtitle">
              Using <strong>{selectedAgent.label}</strong> ({selectedAgent.model}) — trained on your knowledge base.
            </p>
            <div className="t2c-empty-suggestions">
              {["What can you help me with?", "Summarize your knowledge", "Get started"].map((s) => (
                <button key={s} className="t2c-suggestion-chip" onClick={() => handleSuggestion(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          allMessages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))
        )}

        {isLoading && (
          <div className="t2c-typing-indicator">
            <div className="t2c-ai-avatar">AI</div>
            <div className="t2c-typing-dots">
              <span /><span /><span />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="t2c-input-wrapper">
        <form onSubmit={handleSubmit} className="t2c-input-form">
          <TextareaAutosize
            className="t2c-textarea"
            placeholder={`Message ${selectedAgent.label}...`}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            rows={1}
            maxRows={5}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="t2c-send-btn"
            aria-label="Send"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
        <p className="t2c-input-hint">Enter to send · Shift+Enter for new line</p>
      </div>

    </div>
  );
}
