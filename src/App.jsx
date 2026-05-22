import React, { useEffect, useState } from 'react';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiInstagram,
  FiSun,
  FiMoon
} from 'react-icons/fi';

export default function App() {
  const [isDayMode, setIsDayMode] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles (stars for night / sparkles for day)
    const newParticles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 60}%`, // Keep mostly in the sky
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${2 + Math.random() * 3}s`
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className={`relative w-full h-screen overflow-hidden flex items-center justify-center p-4 sm:p-8 transition-colors duration-[3000ms] ${isDayMode ? 'bg-[#c8e8f4]' : 'bg-[#0b0f19]'}`}>

      {/* Theme Switcher Button */}
      <button
        onClick={() => {
          setIsDayMode(!isDayMode);
          setAnimKey(k => k + 1);
        }}
        className={`absolute top-6 right-6 z-50 px-4 py-2 rounded-full switch-btn flex items-center gap-2 text-sm font-medium transition-colors duration-[3000ms] ${isDayMode ? 'text-[#4a4a4a] border-[#4a4a4a]/20' : 'text-[#e2e8f0]'}`}
      >
        {isDayMode ? <FiMoon size={16} /> : <FiSun size={16} />}
        <span>{isDayMode ? 'Switch to Night' : 'Switch to Day'}</span>
      </button>

      {/* ─── Animated Background Story ─── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">

        {/* Sky layers (crossfading) */}
        <div className={`absolute inset-0 sky-night transition-opacity duration-[3000ms] ${isDayMode ? 'opacity-0' : 'opacity-100'}`} />
        <div className={`absolute inset-0 sky-day transition-opacity duration-[3000ms] ${isDayMode ? 'opacity-100' : 'opacity-0'}`} />

        {/* Orbs (Escape UP animation via wrapper) */}
        <div className={`absolute inset-0 pointer-events-none ${isDayMode ? 'orb-wrapper-exit' : 'orb-wrapper-enter'}`}>
          <div key={`moon-${animKey}`} className="orb-night" />
        </div>
        <div className={`absolute inset-0 pointer-events-none ${isDayMode ? 'orb-wrapper-enter' : 'orb-wrapper-exit'}`}>
          <div key={`sun-${animKey}`} className="orb-day" />
        </div>

        {/* Clouds */}
        <div className={`cloud-base cloud-1 ${isDayMode ? 'cloud-day' : 'cloud-night'}`} />
        <div className={`cloud-base cloud-2 ${isDayMode ? 'cloud-day' : 'cloud-night'}`} />

        {/* Birds */}
        <div className={`bird bird-1 transition-opacity duration-1500 ${isDayMode ? 'opacity-60' : 'opacity-20'}`}>
          <svg viewBox="0 0 24 24" fill="none" className={`transition-colors duration-1500 ${isDayMode ? 'stroke-[#6b5e7a]' : 'stroke-white'}`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12c3-3 6-3 10 0 4-3 7-3 10 0" />
          </svg>
        </div>
        <div className={`bird bird-2 transition-opacity duration-1500 ${isDayMode ? 'opacity-50' : 'opacity-15'}`}>
          <svg viewBox="0 0 24 24" fill="none" className={`transition-colors duration-1500 ${isDayMode ? 'stroke-[#6b5e7a]' : 'stroke-white'}`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12c3-3 6-3 10 0 4-3 7-3 10 0" />
          </svg>
        </div>

        {/* Particles (Stars/Sparkles) */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={isDayMode ? 'particle-day' : 'particle-night'}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.animationDelay,
              animationDuration: particle.animationDuration
            }}
          />
        ))}

        {/* Hills & Trees Silhouette */}
        <div className="hills">
          {/* Back hill */}
          <div
            className={`absolute bottom-[-15%] left-[-10%] w-[65%] h-[120%] rounded-[100%] transition-all duration-[3000ms] blur-[1px] ${isDayMode ? 'bg-[#a3b8bc] opacity-60' : 'bg-[#0d1627] opacity-90'}`}
          />
          {/* Middle hill */}
          <div
            className={`absolute bottom-[-25%] right-[-10%] w-[75%] h-[110%] rounded-[100%] transition-all duration-[3000ms] ${isDayMode ? 'bg-[#7a9396] opacity-70' : 'bg-[#0a1120] opacity-95'}`}
          />
          {/* Front hill */}
          <div
            className={`absolute bottom-[-35%] left-[-5%] w-[110%] h-[100%] rounded-[100%] transition-all duration-[3000ms] ${isDayMode ? 'bg-[#678286] opacity-80' : 'bg-[#060a13] opacity-100'}`}
          />

          {/* Trees */}
          <div className="absolute bottom-[20%] left-[15%] flex items-end gap-[2px]">
            <div className={`tree w-2 h-14 rounded-t-sm ${isDayMode ? 'bg-[#556e72]' : 'bg-[#050811]'}`} />
            <div className={`tree w-3 h-20 rounded-t-sm ${isDayMode ? 'bg-[#4a6366]' : 'bg-[#050811]'}`} />
            <div className={`tree w-2 h-10 rounded-t-sm ${isDayMode ? 'bg-[#556e72]' : 'bg-[#050811]'}`} />
          </div>

          <div className="absolute bottom-[25%] right-[25%] flex items-end gap-[3px]">
            <div className={`tree w-3 h-16 rounded-t-sm ${isDayMode ? 'bg-[#5d7679]' : 'bg-[#04060d]'}`} />
            <div className={`tree w-[14px] h-28 rounded-t-sm ${isDayMode ? 'bg-[#4f686b]' : 'bg-[#04060d]'}`} />
          </div>

          <div className="absolute bottom-[10%] right-[10%] flex items-end gap-1">
            <div className={`tree w-2 h-12 rounded-t-sm ${isDayMode ? 'bg-[#445b5e]' : 'bg-[#020306]'}`} />
            <div className={`tree w-2 h-16 rounded-t-sm ${isDayMode ? 'bg-[#3c5255]' : 'bg-[#020306]'}`} />
          </div>
        </div>

      </div>

      {/* ─── Foreground Content ─── */}
      <main className={`relative z-10 w-full max-w-2xl glass-card p-8 sm:p-12 text-left sm:text-center transition-colors duration-[3000ms] ${isDayMode ? 'glass-day text-[#4a4a4a]' : 'glass-night text-[#e2e8f0]'}`}>

        <h1 className={`name-heading text-5xl sm:text-6xl mb-6 ${isDayMode ? 'heading-day' : 'heading-night'}`}>
          AHMET KARADEMİR
        </h1>

        <p className={`text-[15px] sm:text-[17px] leading-relaxed mb-10 font-light text-justify hyphens-auto transition-colors duration-[3000ms] ${isDayMode ? 'text-[#595260]' : 'text-[#94a3b8]'}`}>
          I am a Software Engineer currently working at <span className={`font-medium transition-colors duration-[3000ms] ${isDayMode ? 'text-[#4a3d5c]' : 'text-[#f1f5f9]'}`}>Alternatif Bank</span>, the Turkish subsidiary of The Commercial Bank (Q.S.C.), a leading financial institution headquartered in Qatar. I have experience with .NET, Node.js, Spring, and I’ve also had the opportunity to work with React.js, Flutter, and Angular. My approach to development is technology-agnostic, allowing me to adapt to different software architectures. While my current role involves specialized work, the diverse experiences with various technologies have equipped me with flexibility and problem-solving skills that enable me to thrive in any project.
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap justify-start sm:justify-center gap-3 sm:gap-4">
          <a
            href="https://github.com/ahmetkarademir"
            target="_blank"
            rel="noopener noreferrer"
            className={`social-link ${isDayMode ? 'social-day' : 'social-night'}`}
            aria-label="GitHub"
          >
            <FiGithub size={18} strokeWidth={2} />
            <span>GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/ahmetkarademir"
            target="_blank"
            rel="noopener noreferrer"
            className={`social-link ${isDayMode ? 'social-day' : 'social-night'}`}
            aria-label="LinkedIn"
          >
            <FiLinkedin size={18} strokeWidth={2} />
            <span>LinkedIn</span>
          </a>

          <a
            href="mailto:ahmet@ahmet.digital"
            className={`social-link ${isDayMode ? 'social-day' : 'social-night'}`}
            aria-label="Email"
          >
            <FiMail size={18} strokeWidth={2} />
            <span>Email</span>
          </a>

          <a 
            href="https://instagram.com/ahmetkarademir" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`social-link ${isDayMode ? 'social-day' : 'social-night'}`}
            aria-label="Instagram"
          >
            <FiInstagram size={18} strokeWidth={2} />
            <span>Instagram</span>
          </a>
        </div>

      </main>

    </div>
  );
}
