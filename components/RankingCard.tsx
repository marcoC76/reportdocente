import React from 'react';
import { LucideIcon, Users } from 'lucide-react';

interface RankingItem {
  id: string | number;
  name: string;
  subtext?: string;
  value: number;
  count?: number;
}

interface RankingCardProps {
  title: string;
  icon: LucideIcon;
  items: RankingItem[];
  valueLabel?: string;
  showCount?: boolean;
  onItemClick?: (item: RankingItem) => void;
  className?: string;
}

export const RankingCard: React.FC<RankingCardProps> = ({ 
  title, 
  icon: Icon, 
  items,
  valueLabel = "Calif.",
  showCount = false,
  onItemClick,
  className = ''
}) => {
  const maxValue = items.length > 0 ? Math.max(...items.map(i => i.value)) : 10;

  const getBarGradient = (grade: number) => {
    if (grade >= 9) return 'from-emerald-400 to-green-500';
    if (grade >= 8) return 'from-cyan-400 to-blue-500';
    if (grade >= 6) return 'from-yellow-400 to-orange-500';
    return 'from-red-400 to-rose-500';
  };

  const getValueColor = (grade: number) => {
    if (grade >= 9) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (grade >= 8) return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
    if (grade >= 6) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
  };

  return (
    <div className={`bg-slate-800 rounded-2xl shadow-lg border border-slate-700/50 flex flex-col overflow-hidden transition-transform hover:scale-[1.01] duration-300 ${className}`}>
      <div className="p-5 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/50 shrink-0">
        <h3 className="font-semibold text-slate-100 flex items-center gap-2">
          {title}
        </h3>
        <div className="p-1.5 bg-slate-700/50 rounded-lg border border-slate-600/50">
           <Icon className="w-4 h-4 text-slate-400" />
        </div>
      </div>
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900/50 text-[10px] uppercase font-bold text-slate-500 tracking-wider sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                    <th className="px-4 py-3 w-12 text-center bg-slate-900/80">#</th>
                    <th className="px-4 py-3 bg-slate-900/80">Nombre</th>
                    <th className="px-4 py-3 text-right bg-slate-900/80">{valueLabel}</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
                {items.length > 0 ? items.map((item, index) => (
                    <tr 
                      key={item.id} 
                      onClick={() => onItemClick && onItemClick(item)}
                      className={`transition-all duration-200 group animate-slide-up-fade ${
                        onItemClick 
                          ? 'cursor-pointer hover:bg-slate-700/60 hover:shadow-[inset_2px_0_0_0_rgba(6,182,212,1)]' 
                          : 'hover:bg-slate-700/40'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <td className="px-4 py-3 text-center align-middle">
                            <div className={`w-6 h-6 mx-auto rounded-full flex items-center justify-center text-xs font-bold shadow-lg transition-transform group-hover:scale-110 duration-200 ${
                                index === 0 ? 'bg-gradient-to-br from-yellow-300 to-yellow-500 text-yellow-900 ring-2 ring-yellow-500/20' :
                                index === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-slate-900' :
                                index === 2 ? 'bg-gradient-to-br from-orange-300 to-orange-400 text-orange-900' :
                                'text-slate-400 bg-slate-700'
                            }`}>
                                {index + 1}
                            </div>
                        </td>
                        <td className="px-4 py-3 align-middle">
                            <div className="font-medium text-slate-200 text-sm group-hover:text-cyan-400 transition-colors group-hover:translate-x-1 duration-200" title={item.name}>
                              {item.name}
                            </div>
                            {(item.subtext || (showCount && item.count)) && (
                              <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 group-hover:translate-x-1 duration-200 delay-75">
                                  {showCount && item.count !== undefined && (
                                    <span className="flex items-center gap-1 bg-slate-700/50 px-1.5 py-0.5 rounded text-[10px] text-slate-400">
                                      <Users className="w-2.5 h-2.5" /> {item.count}
                                    </span>
                                  )}
                                  <span className="truncate max-w-[150px]">{item.subtext}</span>
                              </div>
                            )}
                        </td>
                        <td className="px-4 py-3 text-right align-middle">
                            <div className="flex items-center justify-end gap-3">
                                <div className="w-12 h-1 bg-slate-700 rounded-full overflow-hidden hidden sm:block shrink-0">
                                    <div 
                                        className={`h-full rounded-full bg-gradient-to-r ${getBarGradient(item.value)} shadow-[0_0_8px_rgba(0,0,0,0.5)] transition-all duration-500 ease-out`} 
                                        style={{ width: `${maxValue > 0 ? (item.value / maxValue) * 100 : 0}%` }}
                                    />
                                </div>
                                <span className={`font-bold text-xs px-2 py-1 rounded-md min-w-[36px] text-center border transition-transform group-hover:scale-110 ${getValueColor(item.value)}`}>
                                    {item.value.toFixed(1)}
                                </span>
                            </div>
                        </td>
                    </tr>
                )) : (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-xs text-slate-500">
                      No hay datos disponibles
                    </td>
                  </tr>
                )}
            </tbody>
        </table>
      </div>
    </div>
  );
};