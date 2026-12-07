import { Check, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const whatsappNumber = "8801537662683";

const quickMessages = [
  "Hi Sanwar, I would like to discuss an AI/ML collaboration.",
  "Hi Sanwar, I saw your medical AI research and want to know more.",
  "Hi Sanwar, I am interested in your web development work.",
  "Hi Sanwar, I want to talk about a research or publication opportunity.",
  "Hi Sanwar, I would like to connect about a professional opportunity.",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(quickMessages[0]);
  const [customMessage, setCustomMessage] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const outgoingMessage = customMessage.trim() || selectedMessage;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(outgoingMessage)}`;

  return (
    <aside className={`premium-chatbot${isOpen ? " open" : ""}`} aria-label="WhatsApp chatbot">
      <button
        ref={toggleRef}
        className="chatbot-toggle"
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-controls="chatbot-dialog"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        <span className="chatbot-toggle-icon">{isOpen ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}</span>
        <span>{isOpen ? "Close" : "Chat with me"}</span>
      </button>

      <div id="chatbot-dialog" className="chatbot-panel" role="dialog" aria-modal="false" aria-labelledby="chatbot-title" hidden={!isOpen} aria-hidden={!isOpen}>
        <div className="chatbot-header">
          <span className="chatbot-avatar"><Sparkles aria-hidden="true" /><i aria-hidden="true" /></span>
          <div>
            <strong id="chatbot-title">Let’s talk</strong>
            <small><b aria-hidden="true" /> Usually replies quickly</small>
          </div>
          <button
            className="chatbot-close"
            type="button"
            onClick={() => { setIsOpen(false); toggleRef.current?.focus(); }}
            aria-label="Close chatbot dialog"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="chatbot-body">
          <div className="chatbot-intro">
            <span className="chatbot-intro-label"><Sparkles aria-hidden="true" /> Sanwar’s assistant</span>
            <div className="chatbot-message bot">
              Hi there! What would you like to talk about?
            </div>
            <p>Choose a topic below or write a message. I’ll open WhatsApp with everything ready to send.</p>
          </div>

          <div className="chatbot-suggestions" aria-label="Suggested messages">
            {quickMessages.map((message) => (
              <button
                className={selectedMessage === message && !customMessage.trim() ? "active" : ""}
                type="button"
                key={message}
                onClick={() => { setSelectedMessage(message); setCustomMessage(""); }}
              >
                <><span>{message.replace(/^Hi Sanwar, /, "")}</span><Check aria-hidden="true" /></>
              </button>
            ))}
          </div>

          <label className="chatbot-compose">
            <span>Or write your own message</span>
            <textarea value={customMessage} onChange={(event) => setCustomMessage(event.target.value)} placeholder="Tell me what’s on your mind..." rows={3} maxLength={500} />
          </label>

          <div className="chatbot-preview" aria-live="polite"><span>Message preview</span><div className="chatbot-message user">{outgoingMessage}</div></div>
        </div>

        <a className="chatbot-send" href={whatsappUrl} target="_blank" rel="noreferrer">
          <span><b>Continue on WhatsApp</b><small>Your message will be pre-filled</small></span><Send aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
