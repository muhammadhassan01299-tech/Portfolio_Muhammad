import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown, MapPin } from 'lucide-react';
import profilePic from '../assets/profile.jpg';

const ROLES = [
  'Backend Developer',
  'Python Engineer',
  'FastAPI Specialist',
  'PostgreSQL Expert',
  'AI-Augmented Builder',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState(false);
  const cubeRef = useRef<HTMLDivElement>(null);

  // Typewriter
  useEffect(() => {
    const target = ROLES[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  // Mount animation
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // 3D cube rotation on mouse move
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!cubeRef.current) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const rx = ((e.clientY - cy) / cy) * -20;
      const ry = ((e.clientX - cx) / cx) * 20;
      cubeRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl animate-pulse-slow-delay pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div
          className={`transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 text-sm text-cyan-400 font-medium animate-fade-in-down">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-ping-slow" />
            Open to Work
          </div>

          <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-tight mb-4">
            <span className="block text-white/90">Muhammad</span>
            <span className="block text-gradient-cyan">Wali Hassan</span>
          </h1>

          <div className="h-12 flex items-center mb-6">
            <span className="text-xl lg:text-2xl font-light text-white/60 mr-1">
              Aspiring&nbsp;
            </span>
            <span className="text-xl lg:text-2xl font-bold text-cyan-400">
              {displayed}
              <span className="cursor-blink">|</span>
            </span>
          </div>

          <p className="text-white/60 text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
            Computer Science graduate building scalable backend systems with Python, FastAPI &amp;
            PostgreSQL. Passionate about AI-augmented development and clean, efficient code.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <div className="flex items-center gap-1.5 text-white/50 text-sm">
              <MapPin size={14} className="text-cyan-400" />
              Sambrial, Sialkot, Pakistan
            </div>
            <div className="flex items-center gap-1.5 text-white/50 text-sm">
              <Phone size={14} className="text-cyan-400" />
              +92 313-1498344
            </div>
            <div className="flex items-center gap-1.5 text-white/50 text-sm">
              <Mail size={14} className="text-cyan-400" />
              muhammadhassan01299@gmail.com
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-glow font-semibold">
              Get In Touch
            </a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-outline font-semibold">
              View Projects
            </a>
          </div>

          <div className="flex items-center gap-5 mt-8">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon">
              <Linkedin size={20} />
            </a>
            <a href="mailto:muhammadhassan01299@gmail.com" className="social-icon">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right — 3D floating cube avatar */}
        <div className="flex items-center justify-center">
          <div className="perspective-800">
            <div
              ref={cubeRef}
              className="cube-wrapper transition-transform duration-100"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Orbit rings */}
              <div className="orbit-ring ring-1" />
              <div className="orbit-ring ring-2" />
              <div className="orbit-ring ring-3" />

              {/* Central glowing sphere */}
              <div className="hero-sphere">
                <div className="sphere-inner" />  {/* rotating glow background */}
                <div className="absolute inset-0 rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={profilePic}
                    alt="Muhammad Wali Hassan"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              {/* Orbiting tech badges */}
              <div className="orbit-badge badge-python" style={{ '--angle': '0deg' } as React.CSSProperties}>Python</div>
              <div className="orbit-badge badge-fastapi" style={{ '--angle': '72deg' } as React.CSSProperties}>FastAPI</div>
              <div className="orbit-badge badge-pg" style={{ '--angle': '144deg' } as React.CSSProperties}>PostgreSQL</div>
              <div className="orbit-badge badge-git" style={{ '--angle': '216deg' } as React.CSSProperties}>Git</div>
              <div className="orbit-badge badge-docker" style={{ '--angle': '288deg' } as React.CSSProperties}>Docker</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/80 transition-colors animate-bounce-slow"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </button>
    </section>
  );
}
