import { useState } from "react";
import { Bot, ChevronDown, MessageCircle, Send, X } from "lucide-react";
import "./SupportChat.css";

const initialMessages = [
  {
    id: 1,
    role: "assistant",
    text: "Hi! I’m the Cambridge Rentals AI assistant. How can I help you today?",
  },
];

const quickQuestions = [
  "How do I book a property?",
  "Can I schedule a viewing?",
  "I need help listing my property",
];

const getReply = (message) => {
  const question = message.toLowerCase();

  if (question.includes("book") || question.includes("rent")) {
    return "To get started, browse our featured homes and choose a property that fits your needs. Our support team can then help confirm availability and next steps.";
  }

  if (question.includes("viewing") || question.includes("visit")) {
    return "We can help arrange a viewing. Tell us which property you’re interested in, and a support specialist will follow up with available times.";
  }

  if (question.includes("list") || question.includes("property")) {
    return "We’d love to help you list your property. Select “List a property” above to create an account, then our team will guide you through the listing details.";
  }

  return "Thanks for reaching out! I can help with bookings, property viewings, and listing a home. If you need anything more specific, I can connect you with our support team.";
};

const SupportChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (message = input) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isTyping) return;

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: Date.now(), role: "user", text: trimmedMessage },
    ]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      setMessages((currentMessages) => [
        ...currentMessages,
        { id: Date.now() + 1, role: "assistant", text: getReply(trimmedMessage) },
      ]);
      setIsTyping(false);
    }, 650);
  };

  return (
    <aside className={`support-chat ${isOpen ? "support-chat--open" : ""}`}>
      {isOpen && (
        <section className="support-chat__panel" aria-label="AI support chat">
          <header className="support-chat__header">
            <div className="support-chat__identity">
              <span className="support-chat__avatar"><Bot size={19} /></span>
              <div>
                <h2>Cambridge Support</h2>
                <span><i /> Usually replies instantly</span>
              </div>
            </div>
            <button
              className="support-chat__close"
              type="button"
              aria-label="Close support chat"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </header>

          <div className="support-chat__messages" aria-live="polite">
            {messages.map((message) => (
              <div className={`support-chat__message support-chat__message--${message.role}`} key={message.id}>
                {message.text}
              </div>
            ))}
            {isTyping && <div className="support-chat__message support-chat__message--assistant support-chat__typing">Typing...</div>}
          </div>

          {messages.length === 1 && (
            <div className="support-chat__quick-replies">
              {quickQuestions.map((question) => (
                <button type="button" key={question} onClick={() => sendMessage(question)}>
                  {question}
                </button>
              ))}
            </div>
          )}

          <form
            className="support-chat__composer"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask us anything..."
              aria-label="Message Cambridge Support"
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || isTyping}>
              <Send size={17} />
            </button>
          </form>
          <p className="support-chat__disclaimer">AI assistant · Cambridge Rentals support</p>
        </section>
      )}

      {!isOpen && (
        <button className="support-chat__launcher" type="button" onClick={() => setIsOpen(true)}>
          <MessageCircle size={21} />
          <span>Chat with support</span>
        </button>
      )}
      {isOpen && (
        <button className="support-chat__minimize" type="button" onClick={() => setIsOpen(false)} aria-label="Minimize support chat">
          <ChevronDown size={20} />
        </button>
      )}
    </aside>
  );
};

export default SupportChat;
