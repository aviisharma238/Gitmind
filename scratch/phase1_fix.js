const fs = require('fs');

try {
  let lines = fs.readFileSync('app/chat/page.js', 'utf8').split('\n');
  let newLines = [];
  let found = false;

  for (let i = 0; i < lines.length; i++) {
    newLines.push(lines[i]);
    if (lines[i].includes('<div ref={messagesEndRef} />') && !found) {
      found = true;
      i++; // skip the next line which is the unbalanced '      </div>'
      
      // Inject correct balanced closing tags and the Markdown Pane
      newLines.push('        </div>'); // closes chat-messages
      newLines.push('      </div>'); // closes chat-main-pane
      
      newLines.push('      <div className="markdown-side-pane" style={{ flex: 1, overflowY: \'auto\', borderLeft: \'1px solid rgba(255,255,255,0.1)\', padding: \'2rem\', backgroundColor: \'rgba(0,0,0,0.3)\', display: messages.some(m => m.role === "assistant") ? "block" : "none" }}>');
      newLines.push('        <ReactMarkdown remarkPlugins={[remarkGfm]} className="markdown-body">');
      newLines.push('          {messages.slice().reverse().find(m => m.role === "assistant")?.content || ""}');
      newLines.push('        </ReactMarkdown>');
      newLines.push('      </div>'); // closes markdown-side-pane
      newLines.push('      </div>'); // closes chat-layout-split
    }
  }

  fs.writeFileSync('app/chat/page.js', newLines.join('\n'));
  console.log('Fixed syntax');
} catch(e) {
  console.error("Failed", e);
}
