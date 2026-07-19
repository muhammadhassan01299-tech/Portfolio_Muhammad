export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-2xl font-black tracking-tight">
          <span className="text-gradient-cyan">MWH</span>
        </div>
        <p className="text-white/30 text-sm">
          &copy; {new Date().getFullYear()} Muhammad Wali Hassan. All rights reserved.
        </p>
        <p className="text-white/20 text-xs">
          Built with React &amp; CSS Animations
        </p>
      </div>
    </footer>
  );
}
