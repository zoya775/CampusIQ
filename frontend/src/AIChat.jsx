
import { useState } from "react";
import { sendAIMessage } from "./api";
import "./AIChat.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function AIChat({ token }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm CampusIQ, your AI campus assistant. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(messageText = input) {
    const message = messageText.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setInput("");
    setError("");
    setLoading(true);

    try {
         const history = messages
        .filter((item) => item.role === "user" || item.role === "assistant")
        .slice(-10)
        .map((item) => ({
            role: item.role,
            content: item.content,
        }));

const response = await sendAIMessage(token, message, history);

setMessages((previous) => [
  ...previous,
  {
    role: "assistant",
    content: response.reply,
    sources: response.sources,
  },
]);

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    handleSend();
  }

  return (
    <div className="ai-chat-page">
      <div className="ai-chat-header">
        <div>
          <p className="eyebrow">CAMPUSIQ INTELLIGENCE</p>
          <h1>AI Campus Assistant</h1>
          <p>Ask questions and get assistance with your campus activities.</p>
        </div>
        <div className="ai-status">
          <span className="ai-status-dot"></span>
          AI Assistant
        </div>
      </div>

      <div className="ai-chat-container">
        <div className="ai-chat-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`ai-message ${message.role}`}
            >
              <div className="ai-message-avatar">
                {message.role === "assistant" ? "C" : "You"}
              </div>

              <div className="ai-message-content">
                <span>
                  {message.role === "assistant"
                    ? "CampusIQ"
                    : "You"}
                </span>
                <div className="ai-markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {message.content}
                </ReactMarkdown>
              </div>

                {message.role === "assistant" &&
                message.sources?.length > 0 && (
                    <div className="ai-message-sources">
                    <span className="ai-sources-heading">
                        Reference Documents
                    </span>

                    {message.sources.map((source) => (
                        <a
                        key={source.id}
                        href={source.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ai-source-link"
                        >
                        <span>📄</span>
                        <span>{source.title}</span>
                        <span>↗</span>
                        </a>
                    ))}
                    </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-message assistant">
              <div className="ai-message-avatar">C</div>
              <div className="ai-message-content">
                <span>CampusIQ</span>
                <p className="ai-typing">Thinking...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="ai-error">
              {error}
            </div>
          )}
        </div>

        <div className="ai-chat-bottom">
          {messages.length === 1 && (
            <div className="ai-suggestions">
              <p>Try asking:</p>
              <button
                type="button"
                onClick={() =>
                  handleSend("What can you help me with?")
                }
              >
                What can you help me with?
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSend("How can I use CampusIQ?")
                }
              >
                How can I use CampusIQ?
              </button>
            </div>
          )}

          <form className="ai-chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask CampusIQ something..."
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </form>

          <p className="ai-disclaimer">
            CampusIQ AI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AIChat;
