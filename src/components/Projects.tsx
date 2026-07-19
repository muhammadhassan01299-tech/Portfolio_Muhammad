import { useInView } from '../hooks/useInView';
import { SectionHeader } from './About';
import { ExternalLink, Github, Server, Database, Zap, Bot } from 'lucide-react';

const PROJECTS = [
  {
    icon: Server,
    title: 'FastAPI REST Backend',
    desc: 'Full-featured REST API built with FastAPI, featuring JWT authentication, CRUD operations, and PostgreSQL integration via SQLAlchemy ORM.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'JWT'],
    color: 'from-cyan-500/20 to-blue-600/20',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    glow: 'shadow-cyan-500/10',
  },
  {
    icon: Database,
    title: 'PostgreSQL Data Pipeline',
    desc: 'Designed and implemented a data pipeline with PostgreSQL, featuring complex queries, indexing strategies, and performance optimization.',
    tags: ['PostgreSQL', 'Python', 'Data Modeling'],
    color: 'from-emerald-500/20 to-teal-600/20',
    border: 'border-emerald-500/30',
    iconColor: 'text-emerald-400',
    glow: 'shadow-emerald-500/10',
  },
  {
    icon: Bot,
    title: 'AI-Assisted Debug Tool',
    desc: 'Built a debugging assistant workflow that uses AI coding tools to identify, analyze, and suggest fixes for common backend errors in Python codebases.',
    tags: ['Python', 'AI Tools', 'Automation'],
    color: 'from-purple-500/20 to-pink-600/20',
    border: 'border-purple-500/30',
    iconColor: 'text-purple-400',
    glow: 'shadow-purple-500/10',
  },
  {
    icon: Zap,
    title: 'n8n Workflow Automation',
    desc: 'Created automated workflows using n8n to connect APIs, trigger events, and automate repetitive backend tasks — reducing manual intervention significantly.',
    tags: ['n8n', 'APIs', 'Automation', 'Webhooks'],
    color: 'from-orange-500/20 to-red-600/20',
    border: 'border-orange-500/30',
    iconColor: 'text-orange-400',
    glow: 'shadow-orange-500/10',
  },
  {
    icon: Server,
    title: 'Dockerized API Service',
    desc: 'Containerized a FastAPI application using Docker with multi-stage builds, environment management, and Docker Compose for local development.',
    tags: ['Docker', 'FastAPI', 'DevOps'],
    color: 'from-sky-500/20 to-blue-600/20',
    border: 'border-sky-500/30',
    iconColor: 'text-sky-400',
    glow: 'shadow-sky-500/10',
  },
  {
    icon: Database,
    title: 'React Frontend Dashboard',
    desc: 'AI-assisted React dashboard for visualizing backend API data, featuring responsive design, real-time updates and custom component debugging.',
    tags: ['React', 'CSS', 'AI-Assisted'],
    color: 'from-yellow-500/20 to-amber-600/20',
    border: 'border-yellow-500/30',
    iconColor: 'text-yellow-400',
    glow: 'shadow-yellow-500/10',
  },
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`group glass-card rounded-3xl p-6 border ${project.border} bg-gradient-to-br ${project.color} shadow-lg ${project.glow} hover:scale-[1.03] hover:shadow-xl transition-all duration-400 cursor-default ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms`, transitionDuration: '700ms' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl glass-card border ${project.border} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
          <project.icon size={22} className={project.iconColor} />
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className={`p-2 rounded-lg glass-card border ${project.border} text-white/60 hover:text-white transition-colors`}>
            <Github size={16} />
          </button>
          <button className={`p-2 rounded-lg glass-card border ${project.border} text-white/60 hover:text-white transition-colors`}>
            <ExternalLink size={16} />
          </button>
        </div>
      </div>

      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-gradient-cyan transition-colors duration-300">
        {project.title}
      </h3>
      <p className="text-white/50 text-sm leading-relaxed mb-4">{project.desc}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold glass-card border ${project.border} ${project.iconColor}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <SectionHeader label="Projects" title="What I've Built" />
          <p className="text-center text-white/50 mt-4 max-w-xl mx-auto text-sm">
            Hands-on backend, API, and automation projects documented on GitHub and Portfolio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <div className={`text-center mt-12 transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-flex items-center gap-2 font-semibold"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
