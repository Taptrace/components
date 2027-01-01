"use client";
import { useState } from "react";
import {
  Archive,
  ArchiveRestore,
  Inbox as Tray,
  MailOpen,
  Mail,
  Undo2,
} from "lucide-react";

export type Message = {
  id: string;
  sender: string;
  subject: string;
  body: string;
  time: string;
  unread?: boolean;
  archived?: boolean;
};
const sample: Message[] = [
  {
    id: "maya",
    sender: "Maya Chen",
    subject: "Review the new checkout",
    body: "Can we show delivery costs before payment?\n\nAt the moment, I have to enter my card details to find out what shipping costs.",
    time: "10:24",
  },
  {
    id: "leo",
    sender: "Leo Park",
    subject: "Launch notes",
    body: "The mobile prototype is ready to test. Can we try it on a smaller screen this afternoon?",
    time: "09:46",
    unread: true,
  },
  {
    id: "june",
    sender: "June Riley",
    subject: "Design critique",
    body: "Bring a flow that surprised you. We’ll walk through it together on Thursday.",
    time: "08:12",
    unread: true,
  },
];
export default function Inbox({
  initialMessages = sample,
  onChange,
}: {
  initialMessages?: Message[];
  onChange?: (message: Message) => void;
} = {}) {
  const [messages, setMessages] = useState(initialMessages),
    [folder, setFolder] = useState("Inbox"),
    [selected, select] = useState<string | undefined>(
      () => initialMessages.find((m) => !m.archived && !m.unread)?.id,
    ),
    [last, setLast] = useState<string>();
  const current = messages.find((m) => m.id === selected);
  const visible = messages.filter((m) =>
    folder === "Archive"
      ? m.archived
      : !m.archived && (folder === "Inbox" || m.unread || m === current),
  );
  function update(m: Message) {
    setMessages((prev) => prev.map((item) => (item.id === m.id ? m : item)));
    onChange?.(m);
  }
  function move(m: Message) {
    update({ ...m, archived: !m.archived });
    setLast(m.archived ? undefined : m.id);
    select(undefined);
  }
  const recent = messages.find((m) => m.id === last);
  return (
    <div role="region" className="ttmail" aria-label="Team inbox">
      <style>{`
.ttmail {
  width: min(100%, 856px);
  container-type: inline-size;
  color: var(--card-foreground, #1d2430);
  background: var(--card, white);
  border: 1px solid var(--border, #e1e4ea);
  border-radius: var(--radius, 18px);
  overflow: hidden;
  box-shadow: 0 8px 26px #14203a09;
  font: 14px/1.5 var(--font-sans, system-ui);
  text-align: left;
}
.ttmail * {
  box-sizing: border-box;
  min-width: 0;
  overflow-wrap: anywhere;
}
.ttmail button {
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 12px;
  border-radius: var(--radius, 9px);
  transition: background 0.18s;
}
.ttmail button:hover {
  background: var(--muted, #edf0f6);
}
.ttmail button:focus-visible {
  outline: 2px solid #3257dd;
  outline-offset: -2px;
}
.ttmail .ttmailheader,
.ttmail .ttmail-folders,
.ttmail .ttmail-who,
.ttmail .ttmailfooter {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ttmail .ttmailheader {
  padding: 17px 22px;
  font-size: 17px;
  letter-spacing: -0.6px;
  font-weight: 650;
  border-bottom: 1px solid var(--border, #ebedf2);
}
.ttmail .ttmail-folders {
  gap: 3px;
  margin-left: auto;
  font-size: 13px;
  letter-spacing: 0;
  font-weight: 500;
}
.ttmail .ttmail-folders button[aria-pressed="true"] {
  background: var(--muted, #eef1fa);
  color: var(--foreground, #264ab0);
}
.ttmail .ttmail-panes {
  display: grid;
  grid-template-columns: 38% 1fr;
}
.ttmail .ttmail-threads {
  padding: 9px;
  border-right: 1px solid var(--border, #ebedf2);
  background: var(--muted, #fafbfc);
}
.ttmail .ttmail-threads button {
  width: 100%;
  text-align: left;
  gap: 10px;
  padding: 16px 11px;
}
.ttmail .ttmail-threads button[aria-pressed="true"] {
  background: var(--muted, #e9eefa);
}
.ttmail .ttmail-avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: -0.3px;
}
.ttmail .ttmail-line {
  display: grid;
  flex: 1;
  gap: 3px;
}
.ttmail .ttmail-line b {
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 5px;
}
.ttmail .ttmail-line b i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3565ec;
}
.ttmail .ttmail-line span {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--muted-foreground, #596276);
  font-size: 13px;
}
.ttmail time {
  margin-left: auto;
  color: var(--muted-foreground, #677084);
  font-size: 11px;
  font-weight: 400;
}
.ttmail .ttmailarticle {
  padding: 28px;
  min-height: 310px;
  display: flex;
  flex-direction: column;
  align-items: start;
}
.ttmail h3 {
  margin: 0 0 20px;
  font: 630 23px/1.2 var(--font-sans, system-ui);
  letter-spacing: -0.9px;
}
.ttmail .ttmail-who {
  width: 100%;
  font-size: 13px;
  font-weight: 550;
}
.ttmail p {
  margin: 18px 0 24px;
  text-align: left;
  white-space: pre-line;
  color: var(--muted-foreground, #4d576b);
  line-height: 1.6;
}
.ttmail .ttmailarticle button {
  margin-top: auto;
  background: var(--primary, #202937);
  color: var(--primary-foreground, white);
  font-size: 13px;
  font-weight: 550;
}
.ttmail .ttmailarticle button:hover {
  background: var(--primary, #374561);
}
.ttmail .ttmailfooter {
  padding: 8px 18px;
  border-top: 1px solid var(--border, #ebedf2);
  font-size: 13px;
}
.ttmail .ttmailfooter button {
  color: var(--foreground, #2347ac);
  font-weight: 600;
  margin-left: auto;
}
@container (max-width:660px) {
  .ttmail .ttmail-panes {
    grid-template-columns: 1fr;
  }
  .ttmail .ttmailheader {
    display: block;
    padding: 12px 14px;
  }
  .ttmail .ttmail-folders {
    margin: 10px 0 0;
    justify-content: space-between;
  }
  .ttmail .ttmail-folders button {
    padding: 9px 7px;
    gap: 4px;
  }
  .ttmail .ttmail-threads {
    padding: 5px;
    border: 0;
    border-bottom: 1px solid var(--border, #ebedf2);
    max-height: 218px;
    overflow: auto;
  }
  .ttmail .ttmail-threads button {
    padding: 10px;
  }
  .ttmail .ttmailarticle {
    padding: 18px;
    min-height: auto;
  }
  .ttmail h3 {
    font-size: 20px;
    margin-bottom: 14px;
  }
  .ttmail p {
    margin: 12px 0 16px;
  }
  .ttmail .ttmailarticle button {
    width: 100%;
    justify-content: center;
    min-height: 42px;
  }
}
@container (max-width:330px) {
  .ttmail .ttmail-folders svg {
    display: none;
  }
}

.ttmail :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttmail,.ttmail *,.ttmail *::before,.ttmail *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttmailheader">
        Postroom
        <div className="ttmail-folders">
          {[Tray, Mail, Archive].map((Icon, i) => {
            const label = ["Inbox", "Unread", "Archive"][i];
            return (
              <button
                key={label}
                type="button"
                aria-pressed={label === folder}
                onClick={() => {
                  setFolder(label);
                  select(undefined);
                  setLast(undefined);
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="ttmail-panes">
        <div className="ttmail-threads">
          {visible.length === 0 && <p>No messages here.</p>}
          {visible.map((m) => (
            <button
              type="button"
              key={m.id}
              aria-pressed={m === current}
              onClick={() => {
                select(m.id);
                if (m.unread) update({ ...m, unread: false });
              }}
            >
              {avatar(m)}
              <span className="ttmail-line">
                <b>
                  {m.sender}
                  {m.unread && <i role="img" aria-label="Unread" />}
                  <time>{m.time}</time>
                </b>
                <span>{m.subject}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="ttmailarticle" aria-live="polite">
          {current ? (
            <>
              <h3>{current.subject}</h3>
              <div className="ttmail-who">
                {avatar(current)}
                {current.sender}
                <time>{current.time}</time>
              </div>
              <p>{current.body}</p>
              <button type="button" onClick={() => move(current)}>
                {current.archived ? (
                  <>
                    <ArchiveRestore size={16} />
                    Restore to inbox
                  </>
                ) : (
                  <>
                    <Archive size={16} />
                    Archive message
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <MailOpen size={23} />
              <p>
                {visible.length
                  ? "Choose a message."
                  : "Nothing left to review."}
              </p>
            </>
          )}
        </div>
      </div>
      {recent && (
        <div className="ttmailfooter">
          <span role="status">Message archived</span>
          <button type="button" onClick={() => move(recent)}>
            <Undo2 size={15} />
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
function avatar(m: Message) {
  const [background, color] = [
    ["#f9dac9", "#813c1c"],
    ["#ccede2", "#1b554c"],
    ["#d3e1f4", "#214983"],
  ][(m.sender.charCodeAt(0) || 0) % 3];
  return (
    <span
      aria-hidden="true"
      className="ttmail-avatar"
      style={{ background, color }}
    >
      {m.sender
        .split(" ")
        .map((s) => s[0])
        .join("")
        .slice(0, 2)}
    </span>
  );
}
