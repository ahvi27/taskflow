import { useTheme } from '../context/ThemeContext';

export default function StatsCard({ icon: Icon, label, value, color = 'brand', sub }) {
  const { isDark } = useTheme();

  const colorMap = {
    brand: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
    green: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/20' },
    yellow: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20' },
    blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  };

  const colorMapLight = {
    brand: { bg: 'bg-brand-50', text: 'text-brand-600', border: 'border-brand-100' },
    green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100' },
    yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-100' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
  };

  const c = isDark ? colorMap[color] : colorMapLight[color];
  const card = isDark
    ? 'bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl p-5 transition-all duration-200 animate-fade-in'
    : 'bg-white border border-gray-200 hover:border-gray-300 rounded-xl p-5 shadow-sm transition-all duration-200 animate-fade-in';

  return (
    <div className={card}>
      <div className="flex items-start justify-between">
        <div>
          <p className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-400'} uppercase tracking-wider`}>{label}</p>
          <p className={`text-3xl font-bold mt-1.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</p>
          {sub && <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{sub}</p>}
        </div>
        <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center flex-shrink-0`}>
          <Icon size={18} className={c.text} />
        </div>
      </div>
    </div>
  );
}
