const fs = require('fs');

let content = fs.readFileSync('app/chat/page.js', 'utf8');

// 1. Add "use client";
if (!content.startsWith('"use client"')) {
  content = '"use client";\n' + content;
}

// 2. Remove App.css
content = content.replace(/import '\.\/App\.css'/g, '');

// 3. Replace react-router-dom imports
content = content.replace(/import\s+\{\s*BrowserRouter,\s*Routes,\s*Route,\s*Link,\s*useLocation\s*\}\s*from\s*'react-router-dom'/g, 'import Link from "next/link"');

// 4. In Navbar, replace useLocation with usePathname
content = content.replace(/const\s+location\s*=\s*useLocation\(\)/g, "const pathname = ''"); // Navbar is already extracted, but it's still in this file and might be used
content = content.replace(/location\.pathname/g, "pathname");

// 5. Remove the App component entirely and export Chat
content = content.replace(/const App = \(\) => \{[\s\S]*?\}\n/g, '');
content = content.replace(/export default App/g, 'export default Chat');

// 6. Provide the generic Message component if needed. Wait, Message is already defined in this file (line 127). Navbar is defined at line 34. RobotIcon at line 9. So those are fine if they are duplicated since they are just scoped to this module.
// But some components might conflict. Actually, if I just export Chat, they are just local components.

fs.writeFileSync('app/chat/page.js', content);
console.log('Fixed app/chat/page.js');
