import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "GitHub Agent",
  description: "AI-Powered Browser-Native GitHub Assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app page">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
