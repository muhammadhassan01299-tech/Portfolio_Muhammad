import { useInView } from '../hooks/useInView';
import { Code2, Zap, GitBranch, Brain } from 'lucide-react';

const CARDS = [
  {
    icon: Code2,
    title: 'Backend First',
    desc: 'Building robust REST APIs with FastAPI and PostgreSQL at the core.',
    color: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
  },
  {
    icon: Brain,
    title: 'AI-Augmented',
    desc: 'Leveraging modern AI coding tools for faster, more efficient development cycles.',
    color: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    desc: 'Actively upskilling in n8n automation and modern AI-driven development practices.',
    color: 'from-orange-500/20 to-yellow-500/20',
    border: 'border-orange-500/30',
    glow: 'shadow-orange-500/20',
  },
  {
    icon: GitBranch,
    title: 'Collaborative',
    desc: 'Comfortable with Git/GitHub workflows and Postman API testing in team environments.',
    color: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    glow: 'shadow-green-500/20',
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <SectionHeader label="About Me" title="Who I Am" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mt-16">
          {/* Left text */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-5 text-white/65 text-base leading-relaxed">
              <p>
                I'm a motivated Computer Science graduate from Government College University, Faisalabad,
                with a strong foundation in backend development. My toolkit centers around{' '}
                <span className="text-cyan-400 font-semibold">Python, FastAPI, and PostgreSQL</span> — technologies
                I've used to build real-world REST APIs and data-driven applications.
              </p>
              <p>
                I thrive in AI-augmented development workflows, combining the speed of modern AI coding
                assistants with solid manual debugging and code review skills. This hybrid approach lets me
                ship quality software faster without sacrificing rigor.
              </p>
              <p>
                Currently expanding my expertise in{' '}
                <span className="text-cyan-400 font-semibold">n8n workflow automation</span> and deepening
                my understanding of scalable backend architecture. My goal is to grow into a strong
                backend/full-stack engineer contributing to impactful products.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['CGPA 3.22/4.00', 'BSCS Graduate', 'Open to Work', 'Pakistan'].map((tag) => (
                <span key={tag} className="px-4 py-1.5 rounded-full glass-card text-xs font-semibold text-cyan-400 border border-cyan-400/20">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right cards */}
          <div className="grid grid-cols-2 gap-4">
            {CARDS.map((card, i) => (
              <div
                key={card.title}
                className={`glass-card rounded-2xl p-5 border ${card.border} bg-gradient-to-br ${card.color} shadow-lg ${card.glow} hover:scale-105 transition-transform duration-300 cursor-default ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${300 + i * 100}ms`, transitionDuration: '700ms' }}
              >
                <card.icon size={28} className="text-white/80 mb-3" />
                <h3 className="text-white font-bold text-sm mb-1">{card.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center mb-2">
      <span className="inline-block text-xs font-bold tracking-[0.3em] text-cyan-400 uppercase mb-3">
        {label}
      </span>
      <h2 className="text-4xl lg:text-5xl font-black text-white">
        {title}
      </h2>
      <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
    </div>
  );
}
