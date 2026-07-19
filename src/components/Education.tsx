import { useInView } from '../hooks/useInView';
import { SectionHeader } from './About';
import { GraduationCap, BookOpen, School } from 'lucide-react';

const EDUCATION = [
  {
    icon: GraduationCap,
    degree: 'BS Computer Science (BSCS)',
    institution: 'Government College University, Faisalabad',
    detail: 'CGPA: 3.22 / 4.00',
    year: '2020 – 2024',
    color: 'from-cyan-500/20 to-blue-600/20',
    border: 'border-cyan-500/30',
    iconColor: 'text-cyan-400',
    glow: 'shadow-cyan-500/10',
  },
  {
    icon: BookOpen,
    degree: 'Intermediate (ICS – Physics)',
    institution: 'Aspire College, Sambrial',
    detail: 'Pre-Engineering with Computer Science',
    year: '2018 – 2020',
    color: 'from-blue-500/20 to-indigo-600/20',
    border: 'border-blue-500/30',
    iconColor: 'text-blue-400',
    glow: 'shadow-blue-500/10',
  },
  {
    icon: School,
    degree: 'Matriculation',
    institution: 'Govt. Islamia High School, Sambrial',
    detail: 'Science Group',
    year: '2016 – 2018',
    color: 'from-emerald-500/20 to-teal-600/20',
    border: 'border-emerald-500/30',
    iconColor: 'text-emerald-400',
    glow: 'shadow-emerald-500/10',
  },
];

function EducationCard({ item, index }: { item: typeof EDUCATION[0]; index: number }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`relative group transition-all duration-700 ${
        inView ? 'opacity-100 translate-x-0' : index % 2 === 0 ? 'opacity-0 -translate-x-10' : 'opacity-0 translate-x-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline connector */}
      {index < EDUCATION.length - 1 && (
        <div className="hidden lg:block absolute left-8 top-full w-0.5 h-10 bg-gradient-to-b from-white/20 to-transparent" />
      )}

      <div
        className={`glass-card rounded-3xl p-7 border ${item.border} bg-gradient-to-br ${item.color} shadow-lg ${item.glow} hover:scale-[1.02] transition-transform duration-300 cursor-default`}
      >
        <div className="flex items-start gap-5">
          <div className={`flex-shrink-0 w-14 h-14 rounded-2xl glass-card border ${item.border} flex items-center justify-center`}>
            <item.icon size={26} className={item.iconColor} />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h3 className="text-white font-bold text-lg leading-tight">{item.degree}</h3>
                <p className={`${item.iconColor} text-sm font-semibold mt-0.5`}>{item.institution}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold glass-card border border-white/10 text-white/60 flex-shrink-0">
                {item.year}
              </span>
            </div>
            <p className="text-white/50 text-sm mt-3">{item.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <SectionHeader label="Education" title="Academic Journey" />
        </div>

        <div className="mt-16 space-y-6">
          {EDUCATION.map((item, i) => (
            <EducationCard key={item.degree} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
