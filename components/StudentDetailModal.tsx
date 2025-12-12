import React from 'react';
import { StudentData } from '../types';
import { X, User, Activity, FileText, ClipboardList, Award, PlusCircle, BookOpen, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface StudentDetailModalProps {
  student: StudentData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ student, isOpen, onClose }) => {
  if (!isOpen || !student) return null;

  const getPercentage = (val: string | number) => {
    const num = Number(val);
    return Math.min(Math.max((num / 10) * 100, 0), 100);
  };

  const chartData = [
    { name: 'Actividades', short: 'Act', value: Number(student.PROMACT), color: '#34d399' },
    { name: 'Cuestionarios', short: 'Cues', value: Number(student.PROMCUES), color: '#c084fc' },
    { name: 'Proyecto', short: 'Proy', value: Number(student.PROYECTO), color: '#fb923c' },
    { name: 'Bitácora', short: 'Bit', value: Number(student.BITACORA), color: '#22d3ee' },
  ];

  const MetricCard = ({ label, value, icon: Icon, color, subtext }: any) => (
    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg flex flex-col gap-3 group hover:border-slate-500/50 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
      <div className="flex justify-between items-start z-10">
        <div className={`p-2 rounded-lg bg-opacity-10 ${color.replace('text-', 'bg-')} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <div className="text-right">
             <span className="text-xl font-bold text-slate-100">{Number(value).toFixed(1)}</span>
             <span className="text-xs text-slate-500 font-medium ml-1">/ 10</span>
        </div>
      </div>
      <div className="z-10">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide group-hover:text-slate-300 transition-colors">{label}</p>
        {subtext && <p className="text-[10px] text-slate-500 mt-0.5">{subtext}</p>}
      </div>
      <div className="w-full bg-slate-700/50 rounded-full h-1.5 mt-1 overflow-hidden z-10">
        <div 
          className={`h-full rounded-full ${color.replace('text-', 'bg-')} shadow-[0_0_8px_rgba(0,0,0,0.5)] transition-all duration-1000 ease-out`} 
          style={{ width: `${getPercentage(value)}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300" onClick={onClose}>
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-slate-700 animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-6 sm:p-8 text-white border-b border-slate-700">
            {/* Abstract Background pattern */}
            <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute -right-10 -top-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute left-10 bottom-0 w-32 h-32 bg-purple-500 rounded-full blur-2xl animate-pulse" style={{ animationDuration: '7s' }}></div>
            </div>

            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-slate-800/50 hover:bg-slate-700/80 rounded-full transition-all hover:scale-110 active:scale-95 border border-slate-700/50 z-10 hover:text-white"
            >
                <X className="w-5 h-5 text-slate-300" />
            </button>
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-[2px] shadow-lg shrink-0 animate-in zoom-in duration-300">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center overflow-hidden">
                        {student.AVATAR ? (
                             <span className="text-2xl font-bold text-cyan-400">{String(student.AVATAR).substring(0,2)}</span>
                        ) : (
                            <User className="w-10 h-10 text-slate-500" />
                        )}
                    </div>
                </div>
                <div className="text-center sm:text-left space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{student.COMPLETO}</h2>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-sm font-medium text-slate-300">
                        <span className="bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full">@{student.NICK}</span>
                        <span className="flex items-center gap-1">
                            <span className="text-slate-400">Equipo:</span>
                            <span className="text-cyan-400 font-bold">{student.EQUIPO || "Sin equipo"}</span>
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="text-slate-400">Grupo:</span>
                            <span className="text-white font-bold">{student.GRUPO}</span>
                        </span>
                    </div>
                </div>
                <div className="ml-auto mt-4 sm:mt-0">
                    <div className={`px-4 py-3 rounded-xl text-center border shadow-lg transform hover:scale-105 transition-transform duration-300 ${Number(student.FINAL) >= 6 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                         <p className="text-[10px] font-bold uppercase tracking-wider opacity-80 mb-1">Promedio Final</p>
                         <p className="text-3xl font-bold leading-none">{Number(student.FINAL).toFixed(1)}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-900 custom-scrollbar">
            
            {/* Top Row: Metrics Grid */}
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Evaluación por Categoría
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <MetricCard 
                    label="Actividades" 
                    value={student.PROMACT} 
                    icon={Activity} 
                    color="text-emerald-400" 
                    subtext="Promedio"
                />
                 <MetricCard 
                    label="Cuestionarios" 
                    value={student.PROMCUES} 
                    icon={ClipboardList} 
                    color="text-purple-400" 
                    subtext="Promedio"
                />
                 <MetricCard 
                    label="Proyecto" 
                    value={student.PROYECTO} 
                    icon={FileText} 
                    color="text-orange-400" 
                    subtext="Calificación"
                />
                <MetricCard 
                    label="Bitácora" 
                    value={student.BITACORA} 
                    icon={BookOpen} 
                    color="text-cyan-400" 
                    subtext="Registro"
                />
            </div>
            
            {/* Middle Row: Chart & Extra Points */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Visual Chart */}
                <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg flex flex-col hover:border-slate-600 transition-colors duration-300">
                    <h3 className="font-bold text-slate-200 flex items-center gap-2 mb-4">
                        <BarChart3 className="w-5 h-5 text-indigo-400" />
                        Perfil de Rendimiento
                    </h3>
                    <div className="flex-1 min-h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                                <XAxis 
                                    dataKey="name" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                    interval={0}
                                />
                                <YAxis 
                                    domain={[0, 10]} 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                                />
                                <Tooltip 
                                    cursor={{ fill: '#334155', opacity: 0.2 }}
                                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }}
                                />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40} animationDuration={1000}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Extra Points Section */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg hover:border-slate-600 transition-colors duration-300">
                    <h3 className="font-bold text-slate-200 flex items-center gap-2 mb-4">
                        <PlusCircle className="w-5 h-5 text-blue-500" />
                        Puntos Extra
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800 hover:border-emerald-500/30 transition-colors">
                            <span className="text-sm font-medium text-slate-400">Puntos Extra 1</span>
                            <span className="font-bold text-emerald-400">+{student.PUNTOEX1}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-800 hover:border-emerald-500/30 transition-colors">
                            <span className="text-sm font-medium text-slate-400">Puntos Extra 2</span>
                            <span className="font-bold text-emerald-400">+{student.PUNTOEX2}</span>
                        </div>
                         <div className="mt-2 pt-2 border-t border-slate-700/50 flex justify-between items-center px-2">
                             <span className="text-xs text-slate-500">Total Puntos Extra</span>
                             <span className="text-sm font-bold text-emerald-300">+{Number(student.PUNTOEX1) + Number(student.PUNTOEX2)}</span>
                         </div>
                    </div>
                     <div className="mt-6">
                         <h3 className="font-bold text-slate-200 flex items-center gap-2 mb-3">
                            <Award className="w-5 h-5 text-yellow-500" />
                            Detalles
                        </h3>
                         <div className="space-y-2 text-sm">
                            <div className="flex justify-between group/item hover:bg-slate-800/50 p-1 rounded transition-colors">
                                <span className="text-slate-400">Asistencia:</span>
                                <span className="text-slate-200 font-medium">{student.TOTALASIS} días</span>
                            </div>
                            <div className="flex justify-between group/item hover:bg-slate-800/50 p-1 rounded transition-colors">
                                <span className="text-slate-400">Edad:</span>
                                <span className="text-slate-200 font-medium">{student.EDAD} años</span>
                            </div>
                             <div className="flex justify-between group/item hover:bg-slate-800/50 p-1 rounded transition-colors">
                                <span className="text-slate-400">Estilo:</span>
                                <span className="text-slate-200 font-medium">{student.ESTILO || 'N/A'}</span>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-slate-700 bg-slate-800 flex justify-end">
            <button 
                onClick={onClose}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-lg text-slate-200 font-medium transition-all shadow-sm hover:shadow-md active:scale-95"
            >
                Cerrar
            </button>
        </div>
      </div>
    </div>
  );
};