import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Logo from './components/images/a-1.svg';
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <Router>
      <div className="header">
        {/* Logo */}
        <img src={Logo} alt="Logo" className="logo" />

        {/* Links */}
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/About">About</Link>
          <Link to="/Skills">Skills</Link>
          <Link to="/Contact">Contact</Link>
         
        </div>

        {/* Social Icons */}
        <div className="social-icons">
          <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
        </div>
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
            <Route path="/Skills" element={<Skills />} />
              <Route path="/Contact" element={<Contact />} />
      
      </Routes>
    </Router>
  )
}

export default App;