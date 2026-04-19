const fs = require('fs');

try {
  let content = fs.readFileSync('app/chat/page.js', 'utf8');

  // 1. Add top imports
  if (!content.includes('ReactMarkdown')) {
    content = content.replace('import Link from "next/link"', 'import Link from "next/link"\nimport ReactMarkdown from "react-markdown"\nimport remarkGfm from "remark-gfm"\nimport { useSpeechRecognition } from "../../hooks/useSpeechRecognition"');
  }

  // 2. Add useSpeechRecognition into Chat
  if (!content.includes('useSpeechRecognition({')) {
    content = content.replace("const [input, setInput] = useState('')", "const [input, setInput] = useState('')\n  const { isListening, toggleListening, isSupported } = useSpeechRecognition({\n    onResult: (result) => {\n      if (result.isFinal) {\n        setInput((prev) => prev + (prev.length > 0 ? ' ' : '') + result.text)\n      }\n    }\n  })");
  }

  // 3. Add Mic Button next to the upload button in chat-compose
  if (!content.includes('title="Use Voice Command"')) {
    content = content.replace('<textarea', '{isSupported && (\n              <button\n                type="button"\n                className={`upload-btn ${isListening ? \'listening\' : \'\'}`}\n                onClick={toggleListening}\n                title="Use Voice Command"\n                style={isListening ? { color: \'red\' } : {}}\n              >\n                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">\n                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>\n                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>\n                    <line x1="12" y1="19" x2="12" y2="23"/>\n                    <line x1="8" y1="23" x2="16" y2="23"/>\n                  </svg>\n              </button>\n            )}\n            <textarea');
  }

  // 4. Implement side-by-side Markdown layout
  if (!content.includes('markdown-side-pane')) {
    content = content.replace('<div className="chat-messages">', '<div className="chat-layout-split" style={{ display: \'flex\', flex: 1, overflow: \'hidden\', position: \'relative\'}}>\n      <div className="chat-main-pane" style={{ flex: 1, display: \'flex\', flexDirection: \'column\' }}>\n        <div className="chat-messages" style={{ flex: 1 }}>');
    content = content.replace('<div ref={messagesEndRef} />\n      </div>', '<div ref={messagesEndRef} />\n        </div>\n      </div>\n      <div className="markdown-side-pane" style={{ flex: 1, overflowY: \'auto\', borderLeft: \'1px solid rgba(255,255,255,0.1)\', padding: \'2rem\', backgroundColor: \'rgba(0,0,0,0.3)\', display: messages.some(m => m.role === "assistant") ? "block" : "none" }}>\n        <ReactMarkdown remarkPlugins={[remarkGfm]} className="markdown-body">\n          {messages.slice().reverse().find(m => m.role === "assistant")?.content || ""}\n        </ReactMarkdown>\n      </div>\n      </div>');
  }

  fs.writeFileSync('app/chat/page.js', content);
  console.log("Success");
} catch(e) {
  console.error("Failed", e);
}
