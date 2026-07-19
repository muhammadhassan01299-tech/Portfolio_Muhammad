import { useInView } from '../hooks/useInView';
import { SectionHeader } from './About';

const SKILLS = [
  { name: 'Python', level: 70, category: 'Language', color: '#3b82f6' },
  { name: 'FastAPI', level: 70, category: 'Backend', color: '#06b6d4' },
  { name: 'PostgreSQL', level: 70, category: 'Database', color: '#10b981' },
  { name: 'HTML / CSS', level: 60, category: 'Frontend', color: '#f59e0b' },
  { name: 'React', level: 50, category: 'Frontend', color: '#f97316' },
  { name: 'Git & GitHub', level: 65, category: 'DevOps', color: '#8b5cf6' },
  { name: 'Docker', level: 55, category: 'DevOps', color: '#0ea5e9' },
  { name: 'Postman', level: 65, category: 'Tools', color: '#ef4444' },
  { name: 'n8n', level: 40, category: 'Automation', color: '#ec4899' },
  { name: 'AI Dev Tools', level: 75, category: 'Workflow', color: '#14b8a6' },
];

const TECH_BADGES = [
  { name: 'Python', icon: '🐍' },
  { name: 'FastAPI', icon: '⚡' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'React', icon: '⚛' },
  { name: 'Git', icon: '🌿' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Postman', icon: '📮' },
  { name: 'n8n', icon: '🔗' },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/80 text-sm font-semibold">{name}</span>
        <span className="text-xs font-bold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
          style={{
            width: inView ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            transitionDelay: `${delay}ms`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <SectionHeader label="Technical Skills" title="My Arsenal" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">
          {/* Skill bars */}
          <div className="space-y-5">
            {SKILLS.map((s, i) => (
              <SkillBar key={s.name} {...s} delay={i * 80} />
            ))}
          </div>

          {/* 3D rotating tech grid */}
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-4 gap-3">
              {TECH_BADGES.map((t, i) => (
                <div
                  key={t.name}
                  className={`tech-badge group transition-all duration-700 ${
                    inView ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="tech-badge-inner">
                    <div className="text-2xl mb-1">{t.icon}</div>
                    <div className="text-[10px] text-white/60 font-semibold text-center leading-tight">{t.name}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '3.22', label: 'CGPA', sub: 'out of 4.0' },
                { value: '10+', label: 'Projects', sub: 'on GitHub' },
                { value: '3+', label: 'Years', sub: 'of Learning' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`glass-card rounded-2xl p-5 text-center border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:scale-105 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${500 + i * 100}ms`, transitionDuration: '700ms' }}
                >
                  <div className="text-3xl font-black text-gradient-cyan">{stat.value}</div>
                  <div className="text-white/80 text-sm font-bold mt-1">{stat.label}</div>
                  <div className="text-white/40 text-xs">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
