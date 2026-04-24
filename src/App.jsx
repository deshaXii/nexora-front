import { useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  useEffect(() => {
    axios.post("https://YOUR-BACKEND.vercel.app/api/track", {
      page: "/"
    });
  }, []);

  return (
    <div className="app">
      <nav>
        <h1>Nexora</h1>
        <button>Get Started</button>
      </nav>

      <section className="hero">
        <h2>Grow Faster With Nexora</h2>
        <p>Modern solutions for modern businesses.</p>
        <button>Start Now</button>
      </section>

      <section className="features">
        <div>⚡ Fast Performance</div>
        <div>🔒 Secure Systems</div>
        <div>📈 Analytics Ready</div>
      </section>
    </div>
  );
}