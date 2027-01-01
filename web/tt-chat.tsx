"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Square,
  Trash2,
  ReceiptText,
  MousePointer2,
} from "lucide-react";

type Turn = { question: string; reply: string };
type ChatProps = {
  title?: string;
  prompts?: string[];
  // Yield text deltas from a server you control. Keep provider credentials there.
  respond?: (
    question: string,
    history: readonly Turn[],
    signal: AbortSignal,
  ) => AsyncIterable<string>;
};

async function* example(
  question: string,
  _history: readonly Turn[],
  signal: AbortSignal,
) {
  const answer = /fee|price|cost/i.test(question)
    ? "Show the delivery fee next to the subtotal. If the items cost $42 and shipping costs $6, show $48 before asking for payment."
    : /button|label|continue/i.test(question)
      ? "Use “Pay $48.00” if tapping charges the card. If the next step is a summary, use “Review order” instead."
      : "This example covers delivery fees and checkout buttons. Try asking about the total or the payment label.";
  for (const chunk of answer.match(/\S+\s*/g) ?? []) {
    if (signal.aborted) return;
    await new Promise((resolve) => setTimeout(resolve, 35));
    yield chunk;
  }
}
export default function Chat({
  title = "Checkout assistant",
  prompts = ["Where should fees go?", "Improve the button label"],
  respond,
}: ChatProps) {
  const [messages, setMessages] = useState<Turn[]>([]),
    [draft, edit] = useState(""),
    [pending, show] = useState<Turn | null>(null),
    [notice, notify] = useState("");
  const running = useRef<AbortController | null>(null),
    field = useRef<HTMLTextAreaElement>(null),
    log = useRef<HTMLDivElement>(null);
  useEffect(() => () => running.current?.abort(), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [pending, messages]);
  function stop(clear = false) {
    running.current?.abort();
    running.current = null;
    edit(clear ? "" : (pending?.question ?? ""));
    show(null);
    if (clear) setMessages([]);
    notify(clear ? "" : "Stopped. Your question is ready to edit.");
    field.current?.focus();
  }
  async function send() {
    const question = draft.trim();
    if (!question || running.current) return;
    const request = new AbortController();
    running.current = request;
    show({ question, reply: "" });
    edit("");
    notify("");
    let reply = "";
    try {
      for await (const token of (respond ?? example)(
        question,
        messages,
        request.signal,
      )) {
        if (request.signal.aborted) return;
        reply += token;
        show({ question, reply });
      }
      if (request.signal.aborted) return;
      if (!reply.trim()) throw Error("Empty reply");
      setMessages([...messages, { question, reply }]);
    } catch {
      if (!request.signal.aborted) {
        edit(question);
        notify("Couldn’t get a reply. Send your question again.");
      }
    } finally {
      if (running.current === request) {
        running.current = null;
        show(null);
      }
    }
  }
  const empty = !messages.length && !pending;
  return (
    <div className="ttmuse">
      <style>{`
        .ttmuse {
          font: 500 14px/1.5 var(--font-sans, system-ui);
          color: var(--card-foreground, #212737);
          background: var(--card, linear-gradient(180deg, #f6f8ff, white 45%));
          border-radius: var(--radius, 22px);
          border: 1px solid var(--border, #dee2ed);
          box-shadow: 0 12px 38px #2030630e;
          container-type: inline-size;
          text-align: left;
          overflow-wrap: anywhere;
        }
        .ttmuse * {
          box-sizing: border-box;
        }
        .ttmuse .bar,
        .ttmuse .foot,
        .ttmuse button,
        .ttmuse .intro,
        .ttmuse .prompts {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ttmuse .bar {
          padding: 16px 20px;
          justify-content: space-between;
        }
        .ttmuse button {
          background: none;
          color: inherit;
          border: 0;
          cursor: pointer;
          font: inherit;
          justify-content: center;
          border-radius: var(--radius, 10px);
          padding: 9px;
        }
        .ttmuse button:hover {
          background: var(--muted, #edf1ff);
        }
        .ttmuse button:disabled {
          color: var(--muted-foreground, #747c89);
          cursor: default;
        }
        .ttmuse .bar button {
          font-size: 12px;
          flex: none;
        }
        .ttmuse .intro {
          flex-direction: column;
          justify-content: center;
          padding: 22px 14px 32px;
          text-align: center;
        }
        .ttmuse .bloom {
          position: relative;
          width: 72px;
          height: 72px;
          margin-bottom: 10px;
        }
        .ttmuse .bloom i {
          position: absolute;
          inset: 0 34% 45%;
          transform-origin: 50% 91%;
          background: linear-gradient(#4a82ff95, #193bbf);
          border-radius: 90% 12% 85% 22%;
          mix-blend-mode: multiply;
        }
        .ttmuse .intro strong {
          font-size: clamp(23px, 5cqw, 33px);
          letter-spacing: -0.045em;
          font-weight: 600;
          line-height: 1.2;
        }
        .ttmuse .prompts {
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 14px;
        }
        .ttmuse .prompts button {
          border: 1px solid var(--border, #dfe4ef);
          background: var(--card, white);
          box-shadow: 0 2px 3px #15265907;
          font-size: 13px;
          padding: 10px 14px;
        }
        .ttmuse .prompts button:hover {
          border-color: #5273ee;
        }
        .ttmuse .prompts svg {
          color: var(--muted-foreground, #385bd9);
        }
        .ttmuse .composer {
          background: var(--card, white);
          box-shadow: 0 2px 6px #13234c0a;
          border: 1px solid var(--border, #d9deea);
          margin: 0 4% 4%;
          padding: 12px;
          border-radius: var(--radius, 17px);
        }
        .ttmuse .composer:focus-within {
          border-color: #4670df;
          box-shadow: 0 0 0 3px #507dff18;
        }
        .ttmuse .composer textarea {
          font: 400 16px/1.5 var(--font-sans, system-ui);
          color: inherit;
          display: block;
          background: transparent;
          padding: 2px 4px;
          resize: vertical;
          margin: 0;
          min-height: 55px;
          width: 100%;
          border: 0;
          outline: 0;
          box-shadow: none;
        }
        .ttmuse .foot {
          justify-content: space-between;
          padding-left: 4px;
          font-size: 12px;
          color: var(--muted-foreground, #5e687f);
        }
        .ttmuse .foot button {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          color: var(--primary-foreground, white);
          background: var(--primary, #284be2);
          flex: none;
        }
        .ttmuse .foot button:disabled {
          background: var(--muted, #ebeff6);
          color: var(--muted-foreground, #67748b);
        }
        .ttmuse .conversation {
          height: 245px;
          overflow: auto;
          padding: 12px 5%;
          overscroll-behavior: contain;
        }
        .ttmuse .question {
          margin: 0 0 14px auto;
          background: var(--muted, #e9efff);
          padding: 10px 15px;
          border-radius: 16px 16px 4px;
          width: fit-content;
          max-width: 90%;
          white-space: pre-wrap;
        }
        .ttmuse .reply {
          line-height: 1.65;
          font-weight: 400;
          white-space: pre-wrap;
          margin-bottom: 22px;
          max-width: 62ch;
        }
        .ttmuse .reply b {
          display: block;
          color: var(--foreground, #2341a9);
          margin-bottom: 4px;
        }
        .ttmuse [role="status"]:not(:empty) {
          padding: 6px 4% 12px;
          color: var(--muted-foreground, #474f5e);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ttmuse .bloom {
            animation: muse-open 0.7s ease-out;
          }
          @keyframes muse-open {
            from {
              opacity: 0;
              transform: scale(0.8) rotate(-30deg);
            }
          }
        }
        @container (max-width:400px) {
          .ttmuse .bar {
            padding: 10px 12px;
            font-size: 13px;
          }
          .ttmuse .intro {
            padding-top: 12px;
          }
          .ttmuse .foot {
            font-size: 11px;
          }
        }

.ttmuse :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttmuse,.ttmuse *,.ttmuse *::before,.ttmuse *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="bar">
        <b>{title}</b>
        <button
          type="button"
          disabled={empty && !draft && !notice}
          onClick={() => stop(true)}
        >
          <Trash2 size={15} /> Clear chat
        </button>
      </div>
      {empty ? (
        <div className="intro">
          <div className="bloom" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <i
                key={index}
                style={{ transform: "rotate(" + index * 30 + "deg)" }}
              />
            ))}
          </div>
          <strong>What feels unclear?</strong>
          <div className="prompts">
            {prompts.map((prompt, i) => (
              <button
                type="button"
                key={prompt}
                onClick={() => {
                  edit(prompt);
                  field.current?.focus();
                }}
              >
                {i === 0 ? (
                  <ReceiptText size={16} />
                ) : (
                  <MousePointer2 size={16} />
                )}
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="conversation"
          ref={log}
          role="log"
          aria-label="Conversation"
          aria-busy={!!pending}
        >
          {(pending ? [...messages, pending] : messages).map(
            ({ question, reply }, i) => (
              <div key={i}>
                <div className="question">{question}</div>
                <div className="reply">
                  <b>{title}</b>
                  {reply || "Thinking…"}
                </div>
              </div>
            ),
          )}
        </div>
      )}
      <div role="status">{notice}</div>
      <div className="composer">
        <textarea
          rows={2}
          ref={field}
          aria-label="Message"
          readOnly={!!pending}
          value={draft}
          placeholder={pending ? "Writing a reply…" : "Ask about this checkout"}
          onChange={(e) => edit(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              void send();
            }
          }}
        />
        <div className="foot">
          <span>
            {respond
              ? "Shift + Enter for a new line"
              : "Scripted replies · stays on this page"}
          </span>
          {pending ? (
            <button
              type="button"
              aria-label="Stop reply"
              onClick={() => stop()}
            >
              <Square size={14} fill="currentColor" />
            </button>
          ) : (
            <button
              type="button"
              aria-label="Send message"
              disabled={!draft.trim()}
              onClick={send}
            >
              <ArrowUp size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
