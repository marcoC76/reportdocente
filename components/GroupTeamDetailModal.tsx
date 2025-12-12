import React, { useMemo } from 'react';
import { StudentData } from '../types';
import { X, Users, BarChart3, GraduationCap, Trophy, User, AlertTriangle } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';
import { getGradeDistribution, getGenderData } from '../utils/stats';

interface GroupTeamDetailModalProps {
  title: string;
  type: 'team' | 'group';
  allStudents: StudentData[];
  isOpen: boolean;
  onClose: () => void;
  onStudentClick?: (student: StudentData) => void;
}

export const GroupTeamDetailModal: React.FC<GroupTeamDetailModalProps> = ({ 
  title, 
  type, 
  allStudents, 
  isOpen, 
  onClose,
  onStudentClick
}) => {
  if (!isOpen) return null;

  // Filter students belonging to this Group or Team
  const filteredStudents = useMemo(() => {
    return allStudents.filter(s => {
      if (type === 'team') return s.EQUIPO === title;
      if (type === 'group') return s.GRUPO === title;
      return false;
    }).sort((a, b) => Number(b.FINAL) - Number(a.FINAL)); // Sort by grade desc
  }, [allStudents, title, type]);

  // Calculate specific stats
  const stats = useMemo(() => {
    const count = filteredStudents.length;
    const avg = filteredStudents.reduce((acc, s) => acc + Number(s.FINAL), 0) / count || 0;
    const passed = filteredStudents.filter(s => Number(s.FINAL) >= 6).length;
    const passRate = (passed / count) * 100 || 0;
    const riskCount = filteredStudents.filter(s => Number(s.FINAL) < 6).length;
    return { count, avg, passRate, riskCount };
  }, [filteredStudents]);

  const gradeData = getGradeDistribution(filteredStudents);
  const genderData = getGenderData(filteredStudents);
  const PIE_COLORS = ['#3b82f6', '#ec4899', '#8b5cf6'];

  const gradientMap: Record<string, string> = {
    '#ef4444': 'url(#modalColorRed)',
    '#f59e0b': 'url(#modalColorYellow)',
    '#3b82f6': 'url(#modalColorBlue)',
    '#22c55e': 'url(#modalColorGreen)'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={onClose}>
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-700 animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 p-6 border-b border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${type === 'team' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'} border border-white/5`}>
                   {type === 'team' ? <Trophy className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                </div>
                <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{type === 'team' ? 'Equipo' : 'Grupo'}</p>
                    <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
                </div>
            </div>
            <button 
                onClick={onClose}
                className="p-2 bg-slate-800/50 hover:bg-slate-700/80 rounded-full transition-colors border border-slate-700/50 text-slate-400 hover:text-white"
            >
                <X className="w-5 h-5" />
            </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950/50 custom-scrollbar">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Total Alumnos</p>
                    <p className="text-2xl font-bold text-white">{stats.count}</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Promedio</p>
                    <p className={`text-2xl font-bold ${stats.avg >= 8 ? 'text-emerald-400' : stats.avg >= 6 ? 'text-blue-400' : 'text-rose-400'}`}>
                        {stats.avg.toFixed(2)}
                    </p>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Aprobación</p>
                    <p className="text-2xl font-bold text-emerald-400">{stats.passRate.toFixed(0)}%</p>
                </div>
                 <div className="bg-slate-800 p-4 rounded-xl border border-slate-700/50">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">En Riesgo</p>
                    <p className="text-2xl font-bold text-rose-400">{stats.riskCount}</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Grade Distribution */}
                <div className="lg:col-span-2 bg-slate-800 p-5 rounded-xl border border-slate-700/50 flex flex-col h-64">
                    <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-cyan-500" /> Distribución de Notas
                    </h3>
                    <div className="flex-1 min-h-0">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={gradeData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                <linearGradient id="modalColorRed" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.9}/>
                                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.4}/>
                                </linearGradient>
                                <linearGradient id="modalColorYellow" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.9}/>
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.4}/>
                                </linearGradient>
                                <linearGradient id="modalColorBlue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4}/>
                                </linearGradient>
                                <linearGradient id="modalColorGreen" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.9}/>
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.4}/>
                                </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                <Tooltip 
                                cursor={{ fill: '#334155', opacity: 0.2 }}
                                contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }}
                                />
                                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                {gradeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={gradientMap[entry.fill] || entry.fill} />
                                ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Gender Distribution */}
                <div className="bg-slate-800 p-5 rounded-xl border border-slate-700/50 flex flex-col h-64">
                    <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4 text-purple-500" /> Género
                    </h3>
                    <div className="flex-1 min-h-0">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                data={genderData}
                                cx="50%"
                                cy="50%"
                                innerRadius="60%"
                                outerRadius="90%"
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                                >
                                {genderData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }} />
                                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: '#94a3b8', fontSize: '10px' }} iconSize={8} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Students List */}
            <div>
                 <h3 className="text-sm font-bold text-slate-300 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-500" /> Miembros ({filteredStudents.length})
                </h3>
                <div className="bg-slate-800 rounded-xl border border-slate-700/50 overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-400">
                        <thead className="bg-slate-900/50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-4 py-3">Nombre</th>
                                <th className="px-4 py-3 text-right">Asistencia</th>
                                <th className="px-4 py-3 text-right">Nota Final</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700/50">
                            {filteredStudents.map((student) => {
                                const grade = Number(student.FINAL);
                                // Calculate percentage (0-10 scale mapped to 0-100%)
                                const percent = Math.min((grade / 10) * 100, 100);
                                // Determine color
                                const barColor = grade >= 6 
                                  ? (grade >= 9 ? 'bg-emerald-500' : grade >= 8 ? 'bg-blue-500' : 'bg-yellow-500') 
                                  : 'bg-rose-500';

                                return (
                                <tr 
                                    key={student.ID || student.NUM} 
                                    className="hover:bg-slate-700/30 transition-colors cursor-pointer"
                                    onClick={() => {
                                        if (onStudentClick) onStudentClick(student);
                                    }}
                                >
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                             <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-xs text-slate-300 shrink-0">
                                                {student.AVATAR ? (
                                                    <span className="text-[9px]">{String(student.AVATAR).substring(0,2)}</span>
                                                ) : <User className="w-3 h-3" />}
                                            </div>
                                            <span 
                                                className="text-slate-200 font-medium truncate max-w-[120px] sm:max-w-[200px] lg:max-w-[280px]" 
                                                title={student.COMPLETO}
                                            >
                                                {student.COMPLETO}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-right">{student.TOTALASIS}</td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            {/* Progress Bar Container */}
                                            <div className="w-24 h-1.5 bg-slate-700/50 rounded-full overflow-hidden hidden sm:block relative" title={`Calificación: ${grade}/10`}>
                                                <div 
                                                    className={`h-full rounded-full ${barColor} transition-all duration-500`} 
                                                    style={{ width: `${percent}%` }}
                                                />
                                                {/* Marker for passing grade (6.0 = 60%) */}
                                                <div className="absolute top-0 bottom-0 left-[60%] w-[1px] bg-slate-500/30 z-10"></div>
                                            </div>
                                            
                                            {/* Numeric Badge */}
                                            <span className={`px-2 py-0.5 rounded text-xs font-bold w-12 text-center ${
                                                grade >= 6 
                                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                            }`}>
                                                {grade.toFixed(1)}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};