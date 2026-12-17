import { useState } from "react";
import "./app.css";

const NAV_LINKS = ["About Us", "Contact Us", "FAQ"];

export default function App() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) alert(`Searching for: ${query}`);
  };

  return (
    <div className="page">
      <div className="card">
        <header className="navbar">
          <a href="#" className="logo">
            <span className="logo-icon" />
            COMPANY
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <div className={`nav-content ${menuOpen ? "open" : ""}`}>
            <form className="search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Enter information..."
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" aria-label="Submit search">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none"
                  stroke="currentColor" strokeWidth="3">
                  <circle cx="10" cy="10" r="7" />
                  <line x1="15" y1="15" x2="21" y2="21" />
                </svg>
              </button>
            </form>

            <nav className="links">
              {NAV_LINKS.map((link) => (
                <a href="#" key={link}>{link}</a>
              ))}
            </nav>

            <button type="button" className="join-btn">Join</button>
          </div>
        </header>

        <main className="hero">
          <h1>WELCOME</h1>
          <p>
            Discover ideas, tools and services designed to help you grow.
  Explore what we offer, learn how we work, and get in touch
  with our team to start your next project today.         
          </p>
          <button type="button" className="learn-btn">LEARN MORE</button>
        </main>
      </div>
    </div>
  );
}