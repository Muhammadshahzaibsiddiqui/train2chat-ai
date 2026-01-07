"use client";

type ChatMessageData = {
  parentId?: string;
};

export function ChatMessage({
  message,
  ...props
}: {
  message: ChatMessageData;
}) {

  return (
    <div
      className="group relative flex items-start px-4 py-2"
      {...props}>
      <div
        className="mx-auto flex w-full">
        <div className="flex-1 space-y-2 overflow-hidden">
          <div className={"inline-block rounded bg-[#F6F7F9] px-4 py-2"}>
            <div className="prose max-w-none break-words text-black prose-p:leading-relaxed prose-pre:p-0 prose-headings:font-normal prose-strong:font-normal">
              {message.content}
            </div>
          </div>
          {message?.answer && (
            <div>
              <div className="float-right inline-block rounded px-4 py-2 bg-[#000000] prose max-w-none break-words text-white prose-p:leading-relaxed prose-pre:p-0 prose-headings:font-normal prose-strong:font-normal">
                {message?.answer}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
