import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Send, Sparkles, Terminal } from "lucide-react";
import { VINAY_PROMPTS } from "../data/portfolioData";

export default function VinayTerminal() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [customInput, setCustomInput] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [activePrompt, setActivePrompt] = useState(VINAY_PROMPTS[0].prompt);
  const [targetResponse, setTargetResponse] = useState(VINAY_PROMPTS[0].response);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);
    let idx = 0;

    const timer = setInterval(() => {
      idx += 2;
      if (idx >= targetResponse.length) {
        setDisplayedText(targetResponse);
        setIsTyping(false);
        clearInterval(timer);
      } else {
        setDisplayedText(targetResponse.slice(0, idx));
      }
    }, 18);

    return () => clearInterval(timer);
  }, [targetResponse]);

  const handlePreset = (index) => {
    setSelectedIndex(index);
    setActivePrompt(VINAY_PROMPTS[index].prompt);
    setTargetResponse(VINAY_PROMPTS[index].response);
  };

  const handleCustomSubmit = (event) => {
    event.preventDefault();
    const cleaned = customInput.trim();
    if (!cleaned) return;

    setSelectedIndex(-1);
    setActivePrompt(cleaned);
    setTargetResponse(
      `[Preview Mode] VINAY AI received "${cleaned}". Live FastAPI + Ollama local inference endpoint is scheduled for backend integration—try the quick prompts or connect your local server.`
    );
    setCustomInput("");
  };

  return (
    <article className="dashboard-card ai-panel">
      <div className="ai-panel-top">
        <div className="ai-panel-header">
          <div className="ai-panel-icon">
            <BrainCircuit size={32} />
          </div>
          <div>
            <p className="project-type">PERSONAL AI PROJECT • LIVE PREVIEW</p>
            <h3>VINAY AI Assistant</h3>
          </div>
        </div>

        <div className="ai-panel-status">
          <Sparkles size={15} />
          <span>Ollama + FastAPI Architecture</span>
        </div>
      </div>

      <div className="ai-preset-row">
        {VINAY_PROMPTS.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            className={`ai-preset-chip ${selectedIndex === idx ? "is-active" : ""}`}
            onClick={() => handlePreset(idx)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="ai-terminal-box">
        <div className="ai-terminal-bar">
          <div className="terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="terminal-title">
            <Terminal size={12} /> vinay-ai://local-preview
          </span>
        </div>

        <div className="ai-terminal-body">
          <div className="ai-msg ai-msg-user">
            <span className="ai-msg-role">YOU</span>
            <p>{activePrompt}</p>
          </div>

          <motion.div
            className="ai-msg ai-msg-bot"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
          >
            <span className="ai-msg-role">VINAY AI</span>
            <p>
              {displayedText}
              {isTyping && <span className="typing-caret" aria-hidden="true" />}
            </p>
          </motion.div>
        </div>

        <form className="ai-terminal-input" onSubmit={handleCustomSubmit}>
          <input
            type="text"
            value={customInput}
            onChange={(event) => setCustomInput(event.target.value)}
            placeholder="Ask VINAY AI preview something..."
            aria-label="Ask VINAY AI preview"
          />
          <button type="submit" aria-label="Send preview message">
            <Send size={15} />
          </button>
        </form>
      </div>
    </article>
  );
}
