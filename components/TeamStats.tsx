import React from 'react';
import { StudentData } from '../types';
import { getTeamPerformance } from '../utils/stats';
import { Trophy, Users } from 'lucide-react';

interface TeamStatsProps {
  students: StudentData[];
}

export const TeamStats: React.FC<TeamStatsProps> = ({ students }) => {
  const teamData = getTeamPerformance(students);
  const maxAverage = teamData.length > 0 ? Math.max(...teamData.map(t => t.average)) : 10;

  const getBarColor = (grade: number) => {
    if (grade >= 9) return 'bg-green-500';
    if (grade >= 8) return 'bg-blue-500';
    if (grade >= 6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-80">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="text-lg font-semibold text-gray-800">Ranking de Equipos</h3>
        <Trophy className="w-5 h-5 text-yellow-500" />
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 sticky top-0 text-xs font-semibold text-gray-500 uppercase tracking-wider z-10">
                <tr>
                    <th className="px-4 py-3 bg-gray-50">#</th>
                    <th className="px-4 py-3 bg-gray-50">Equipo</th>
                    <th className="px-4 py-3 text-right bg-gray-50">Calif.</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {teamData.map((team, index) => (
                    <tr key={team.name} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 w-12">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                index === 0 ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-500/20' :
                                index === 1 ? 'bg-gray-200 text-gray-700' :
                                index === 2 ? 'bg-orange-100 text-orange-800' :
                                'text-gray-400 bg-gray-50'
                            }`}>
                                {index + 1}
                            </div>
                        </td>
                        <td className="px-4 py-3">
                            <div className="font-medium text-gray-900 text-sm">{team.name}</div>
                            <div className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                                <Users className="w-3 h-3" /> {team.count} alumnos
                            </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-3">
                                <div className="w-16 sm:w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                                    <div 
                                        className={`h-full rounded-full ${getBarColor(team.average)}`} 
                                        style={{ width: `${maxAverage > 0 ? (team.average / maxAverage) * 100 : 0}%` }}
                                    />
                                </div>
                                <span className={`font-bold text-sm px-2 py-1 rounded-md ${
                                    team.average >= 9 ? 'bg-green-100 text-green-700' :
                                    team.average >= 8 ? 'bg-blue-100 text-blue-700' :
                                    team.average >= 6 ? 'bg-yellow-100 text-yellow-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                    {team.average.toFixed(1)}
                                </span>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    </div>
  );
};