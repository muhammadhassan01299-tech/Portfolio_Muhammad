import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SectionHeader } from './About';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <SectionHeader label="Contact" title="Let's Connect" />
          <p className="text-center text-white/50 mt-4 max-w-xl mx-auto text-sm">
            Open to backend roles, freelance projects, and collaboration. Let's build something great together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">
          {/* Info panel */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'muhammadhassan01299@gmail.com', href: 'mailto:muhammadhassan01299@gmail.com' },
                { icon: Phone, label: 'Phone', value: '+92 313-1498344', href: 'tel:+923131498344' },
                { icon: MapPin, label: 'Location', value: 'Sambrial, Sialkot, Punjab, Pakistan', href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl glass-card border border-cyan-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400/60 transition-colors">
                    <item.icon size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs font-semibold uppercase tracking-wider">{item.label}</div>
                    <div className="text-white/80 text-sm group-hover:text-white transition-colors break-all">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="glass-card rounded-3xl p-6 border border-white/10">
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-5">Find Me Online</p>
              <div className="flex gap-4">
                {[
                  { icon: Github, label: 'GitHub', href: 'https://github.com', color: 'border-white/20 hover:border-white/50' },
                  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'border-blue-500/30 hover:border-blue-400/60' },
                  { icon: Mail, label: 'Email', href: 'mailto:muhammadhassan01299@gmail.com', color: 'border-cyan-500/30 hover:border-cyan-400/60' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl glass-card border ${s.color} transition-all duration-300 hover:scale-105 group`}
                  >
                    <s.icon size={22} className="text-white/60 group-hover:text-white transition-colors" />
                    <span className="text-white/40 text-xs group-hover:text-white/70 transition-colors">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={`transition-all duration-700 delay-400 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="glass-card rounded-3xl p-8 border border-white/10">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-16 gap-4 animate-fade-in-up">
                  <CheckCircle size={56} className="text-green-400 animate-bounce-slow" />
                  <h3 className="text-white text-xl font-bold">Message Sent!</h3>
                  <p className="text-white/50 text-sm text-center">Thanks for reaching out. I'll get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-white font-bold text-xl mb-6">Send a Message</h3>

                  <div>
                    <label className="text-white/50 text-xs font-bold uppercase tracking-wider block mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Muhammad Ali"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="text-white/50 text-xs font-bold uppercase tracking-wider block mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="hello@example.com"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="text-white/50 text-xs font-bold uppercase tracking-wider block mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity..."
                      className="form-input resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-glow w-full flex items-center justify-center gap-2 font-bold text-base py-4">
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
