import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string; // Expecting a gradient class like 'from-blue-500 to-cyan-500'
  trend?: string;
  trendUp?: boolean;
  onClick?: () => void;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color, trend, trendUp, onClick, className = '' }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 relative overflow-hidden group ${onClick ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : 'hover:-translate-y-1'} ${className}`}
    >
      {/* Background glow effect */}
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 blur-xl bg-gradient-to-br ${color} group-hover:opacity-25 group-hover:scale-125 transition-all duration-500`}></div>
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-slate-400 mb-1 group-hover:text-slate-300 transition-colors">{title}</p>
          <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
          {trend && (
            <div className={`flex items-center mt-2 text-xs font-medium ${trendUp ? 'text-emerald-400' : 'text-rose-400'}`}>
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${color} shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ease-out shadow-black/20`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
};