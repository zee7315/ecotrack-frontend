import React from 'react';
import { Link } from 'react-router-dom';

const Header = (props) => {
  const toggleDarkMode = () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (isDarkMode) {
      localStorage.setItem('ecotrackTheme', 'dark-mode');
    } else {
      localStorage.removeItem('ecotrackTheme');
    }
  };

  React.useEffect(() => {
    const savedTheme = localStorage.getItem('ecotrackTheme');
    if (savedTheme === 'dark-mode') {
      document.body.classList.add('dark-mode');
    }
  }, []);

  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src="/images/logo.png" alt="EcoTrack Logo" width="100" />
        </Link>
      </div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/features">Features</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      <button id="theme-toggle" className="btn" onClick={toggleDarkMode}>
        Dark Mode
      </button>
    </header>
  );
};

export default Header;