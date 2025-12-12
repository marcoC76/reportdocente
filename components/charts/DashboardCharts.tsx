import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { StudentData } from '../../types';
import { 
  getGradeDistribution, 
  getTeamPerformance, 
  getGenderData, 
  getAveragesByCategory, 
  getLearningStylesData 
} from '../../utils/stats';

interface ChartsProps {
  students: StudentData[];
  className?: string;
}

const PIE_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981'];

export const GradeDistributionChart: React.FC<ChartsProps> = ({ students, className }) => {
  const data = getGradeDistribution(students);
  const gradientMap: Record<string, string> = {
    '#ef4444': 'url(#colorRed)',
    '#f59e0b': 'url(#colorYellow)',
    '#3b82f6': 'url(#colorBlue)',
    '#22c55e': 'url(#colorGreen)'
  };

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
      <h3 className="text-lg font-semibold text-slate-200 mb-4 shrink-0">Distribución de Calificaciones</h3>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.4}/>
              </linearGradient>
              <linearGradient id="colorYellow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.4}/>
              </linearGradient>
              <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4}/>
              </linearGradient>
              <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.9}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip 
              cursor={{ fill: '#334155', opacity: 0.2 }}
              contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={gradientMap[entry.fill] || entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const TeamPerformanceChart: React.FC<ChartsProps> = ({ students, className }) => {
  const data = getTeamPerformance(students);

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
      <h3 className="text-lg font-semibold text-slate-200 mb-4 shrink-0">Promedio por Equipo</h3>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <defs>
              <linearGradient id="colorPurple" x1="0" y1="0" x2="1" y2="0">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#334155" />
            <XAxis type="number" domain={[0, 10]} hide />
            <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <Tooltip 
              cursor={{ fill: '#334155', opacity: 0.2 }}
              contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Bar dataKey="average" fill="url(#colorPurple)" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const GenderPieChart: React.FC<ChartsProps> = ({ students, className }) => {
  const data = getGenderData(students);

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
      <h3 className="text-lg font-semibold text-slate-200 mb-4 shrink-0">Distribución por Género</h3>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="90%"
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }} />
            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CategoryRadarChart: React.FC<ChartsProps> = ({ students, className }) => {
  const data = getAveragesByCategory(students);

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
       <h3 className="text-lg font-semibold text-slate-200 mb-4 shrink-0">Desempeño Integral</h3>
       <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
            <Radar
              name="Promedio Clase"
              dataKey="A"
              stroke="#22d3ee"
              strokeWidth={3}
              fill="#22d3ee"
              fillOpacity={0.3}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const LearningStylesChart: React.FC<ChartsProps> = ({ students, className }) => {
  const data = getLearningStylesData(students);

  return (
    <div className={`flex flex-col h-full w-full ${className}`}>
      <h3 className="text-lg font-semibold text-slate-200 mb-4 shrink-0">Estilos de Aprendizaje</h3>
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#334155" />
            <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <PolarRadiusAxis angle={30} tick={false} axisLine={false} />
            <Radar
              name="Estudiantes"
              dataKey="count"
              stroke="#8b5cf6"
              strokeWidth={3}
              fill="#8b5cf6"
              fillOpacity={0.4}
            />
            <Tooltip 
              cursor={{ stroke: '#8b5cf6', strokeWidth: 1 }}
              contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: '1px solid #475569', color: '#f8fafc' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};