import { Link } from 'react-router-dom';
import { Zap, CheckCircle2, BarChart2, Tag, Shield, ArrowRight } from 'lucide-react';

const FEATURES = [
  { icon: CheckCircle2, title: 'Smart task tracking', desc: 'Create, organize, and complete tasks with priority levels and due dates.' },
  { icon: BarChart2, title: 'Productivity insights', desc: 'See your completion rate and stay on top of what matters most.' },
  { icon: Tag, title: 'Categories & filters', desc: 'Sort by Study, Work, Personal, or Other. Filter by status, priority, and more.' },
  { icon: Shield, title: 'Secure & private', desc: 'JWT-based auth keeps your tasks safe. Only you can see your data.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-gray-900 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">TaskFlow</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login" className="text-sm text-gray-400 hover:text-white px-4 py-2 transition-colors">Sign in</Link>
          <Link to="/register" className="btn-primary text-sm">Get started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center px-6 py-24 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-3 py-1 mb-6">
          <Zap size={12} className="text-brand-400" />
          <span className="text-brand-400 text-xs font-medium">The task manager that gets out of your way</span>
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight tracking-tight">
          Do more.<br />
          <span className="text-brand-400">Track less.</span>
        </h1>

        <p className="text-gray-400 text-lg mt-6 leading-relaxed max-w-xl mx-auto">
          TaskFlow keeps your work, study, and personal tasks in one clean place — with smart filters, priorities, and progress tracking built in.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
          <Link to="/register" className="btn-primary text-base px-6 py-3 flex items-center justify-center gap-2">
            Start for free <ArrowRight size={16} />
          </Link>
          <Link to="/login" className="btn-ghost text-base px-6 py-3">
            Sign in
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-all">
              <div className="w-9 h-9 bg-brand-500/10 border border-brand-500/20 rounded-lg flex items-center justify-center mb-3">
                <Icon size={16} className="text-brand-400" />
              </div>
              <h3 className="font-semibold text-white text-sm">{title}</h3>
              <p className="text-gray-500 text-sm mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-900 px-6 py-6 text-center text-gray-600 text-xs max-w-6xl mx-auto">
        Built with React, Node.js, and MongoDB. © {new Date().getFullYear()} TaskFlow.
      </footer>
    </div>
  );
}
