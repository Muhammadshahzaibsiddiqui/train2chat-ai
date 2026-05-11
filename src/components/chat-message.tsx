"use client";

type ChatMessageData = {
  parentId?: string;
  content?: string;
  answer?: string;
  role?: string;
};

export function ChatMessage({ message }: { message: ChatMessageData }) {
  return (
    <div className="t2c-message-group">

      {/* User message */}
      {message.content && (
        <div className="t2c-message-row t2c-user-row">
          <div className="t2c-user-bubble">
            <p>{message.content}</p>
          </div>
          <div className="t2c-user-avatar">You</div>
        </div>
      )}

      {/* AI response */}
      {message?.answer && (
        <div className="t2c-message-row t2c-ai-row">
          <div className="t2c-ai-avatar">AI</div>
          <div className="t2c-ai-bubble">
            <p>{message.answer}</p>
          </div>
        </div>
      )}

    </div>
  );
}
