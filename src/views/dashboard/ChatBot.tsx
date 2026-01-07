"use client";

import type { KeyboardEvent } from "react";
import { useRef, useEffect, useState } from "react";

import Typography from '@mui/material/Typography'

import TextareaAutosize from "react-textarea-autosize";
import { nanoid } from "nanoid";
import Button from '@mui/material/Button';

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'

import { ChatServices } from "@/services/chat";
import { ChatMessage } from "@/components/chat-message";

import DeleteSvgIcon from '@core/svg/Delete'

export default function ChatBot() {

  // Hooks
  const { settings } = useSettings()

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [input, setInput] = useState("");
  const [allMessages, setAllMessages] = useState<any[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      const height = Math.min(window.innerHeight * 0.6, Math.max(100, allMessages.length * 100));

      chatContainerRef.current.style.height = `${height}px`;
    }

    // Only scroll on subsequent message changes
    if (allMessages.length > 0) {
      scrollToBottom();
    }
  }, [allMessages]);

  useEffect(() => {
    const textarea = window.document.querySelector("textarea");

    if (textarea) textarea.focus();
  }, []);

  const handleClearChat = async () => {
    setAllMessages([]);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentInput = input.trim();

    if (!currentInput) return;

    setIsLoading(true);
    const messageToSend = currentInput;

    setInput("");

    const optimisticUserMessage = {
      id: nanoid(),
      role: "user",
      text: messageToSend,
      message: messageToSend,
      content: messageToSend, // Ensure content field exists for display component
      createdAt: Date.now(),
      complete: false, // Mark as temporary/optimistic
    };

    setAllMessages((prev) => [...prev, optimisticUserMessage]);

    const data = await ChatServices.chat(optimisticUserMessage) as Response;

    setAllMessages((prev) => prev.map((msg) => msg.id === optimisticUserMessage.id ? { ...msg, answer: data.answer, complete: true } : msg));
    setIsLoading(false);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (input.trim()) {
        handleSubmit(e as any);
      }
    }
  };

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      <div className="w-full flex justify-between items-center mb-4">
        <Typography variant="h2">How can I help you?</Typography>

        <Button
          onClick={handleClearChat}
          disabled={isLoading}
          variant="contained"
          className={`gap-2 shadow text-sm ${settings.mode === 'dark' ? 'text-white' : 'text-black bg-white'}`}
        >
          <DeleteSvgIcon />
          Clear Chat
        </Button>
      </div>

      <div className="w-full bg-black/10 shadow-sm rounded-lg border flex flex-col flex-1 overflow-x-auto">
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto py-4">
          {allMessages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              messages={allMessages}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>

      </div>
      <div className="mt-6">
        <form onSubmit={handleSubmit} className="relative">
          <TextareaAutosize
            className={`w-full bg-black/10 resize-none px-4 py-3 focus-visible:outline-none disabled:opacity-50 rounded-chat border rounded text-${settings.mode === 'dark' ? 'white' : 'black'}`}
            placeholder="Send a message..."
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            rows={1}
            maxRows={4}
            disabled={isLoading}
          />
        </form>
      </div>
    </div>

  );
}
