import React, { useState, useEffect } from 'react';
import { StudentData } from '../types';
import { Search, ChevronDown, ChevronUp, User, ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface StudentTableProps {
  students: StudentData[];
  onStudentClick?: (student: StudentData) => void;
}

export const StudentTable: React.FC<StudentTableProps> = ({ students, onStudentClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof StudentData; direction: 'asc' | 'desc' } | null>(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, students]);

  const handleSort = (key: keyof StudentData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const downloadCSV = () => {
    if (students.length === 0) return;

    const headers = [
      'ID', 'Nombre', 'Nick', 'Equipo', 'Grupo', 'Edad', 'Sexo', 
      'Estilo', 'Asistencia', 'Actividades', 'Cuestionarios', 
      'Bitacora', 'Proyecto', 'Calif. Base', 'Puntos Extra 1', 'Puntos Extra 2', 'Calificacion Final', 'Estado'
    ];

    const csvContent = [
      headers.join(','),
      ...students.map(s => [
        s.ID,
        `"${s.COMPLETO}"`,
        s.NICK,
        s.EQUIPO,
        s.GRUPO,
        s.EDAD,
        s.SEXO,
        s.ESTILO,
        s.TOTALASIS,
        s.PROMACT,
        s.PROMCUES,
        s.BITACORA,
        s.PROYECTO,
        s.CALI,
        s.PUNTOEX1,
        s.PUNTOEX2,
        s.FINAL,
        s.Edo || (Number(s.FINAL) >= 6 ? 'Aprobado' : 'Reprobado')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'reporte_alumnos.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const filteredStudents = students.filter(student =>
    student.COMPLETO?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.NICK?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.EQUIPO?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedStudents = React.useMemo(() => {
    if (!sortConfig) return filteredStudents;
    return [...filteredStudents].sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];
      
      if (sortConfig.key === 'Edo') {
         aValue = aValue || (Number(a.FINAL) >= 6 ? 'Aprobado' : 'Reprobado');
         bValue = bValue || (Number(b.FINAL) >= 6 ? 'Aprobado' : 'Reprobado');
      }
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredStudents, sortConfig]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedStudents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedStudents = sortedStudents.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getStatusColor = (status: string, grade: number) => {
    if (grade >= 8) return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
    if (grade >= 6) return 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20';
    return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
  };

  return (
    <div className="bg-slate-800 rounded-2xl shadow-lg border border-slate-700/50 overflow-hidden flex flex-col transition-all hover:shadow-cyan-500/5">
      <div className="p-6 border-b border-slate-700/50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-800/50">
        <h3 className="text-lg font-semibold text-slate-100">Listado de Alumnos</h3>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64 group">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4 group-focus-within:text-cyan-400 transition-colors" />
            <input
              type="text"
              placeholder="Buscar por nombre..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-sm text-slate-200 placeholder-slate-600 transition-all shadow-inner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={downloadCSV}
            title="Exportar a CSV"
            className="flex items-center justify-center p-2 bg-slate-900 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-400 hover:text-cyan-400 transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="bg-slate-900/50 text-slate-500 font-medium border-b border-slate-700/50">
            <tr>
              <th className="px-6 py-4 cursor-pointer hover:text-cyan-400 transition-colors group" onClick={() => handleSort('COMPLETO')}>
                <div className="flex items-center gap-2">
                    Nombre <SortIcon column="COMPLETO" currentSort={sortConfig} />
                </div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-cyan-400 transition-colors hidden md:table-cell group" onClick={() => handleSort('EQUIPO')}>
                 <div className="flex items-center gap-2">
                    Equipo <SortIcon column="EQUIPO" currentSort={sortConfig} />
                 </div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-cyan-400 transition-colors hidden sm:table-cell text-center group" onClick={() => handleSort('TOTALASIS')}>
                 <div className="flex items-center justify-center gap-2">
                    Asistencia <SortIcon column="TOTALASIS" currentSort={sortConfig} />
                 </div>
              </th>
              <th className="px-6 py-4 cursor-pointer hover:text-cyan-400 transition-colors text-center group" onClick={() => handleSort('FINAL')}>
                 <div className="flex items-center justify-center gap-2">
                    Calif. Final <SortIcon column="FINAL" currentSort={sortConfig} />
                 </div>
              </th>
               <th className="px-6 py-4 cursor-pointer hover:text-cyan-400 transition-colors text-center group" onClick={() => handleSort('Edo')}>
                 <div className="flex items-center justify-center gap-2">
                    Estado <SortIcon column="Edo" currentSort={sortConfig} />
                 </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/30">
            {paginatedStudents.length > 0 ? (
              paginatedStudents.map((student, index) => (
                <tr 
                  key={student.ID || student.NUM} 
                  className="hover:bg-slate-700/40 border-l-2 border-transparent hover:border-cyan-500 transition-all duration-200 group cursor-pointer animate-slide-up-fade"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => onStudentClick?.(student)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 transition-transform group-hover:translate-x-1 duration-200">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-cyan-400 font-bold text-xs shrink-0 ring-2 ring-transparent group-hover:ring-cyan-500/50 group-hover:scale-110 transition-all duration-300 shadow-md">
                        {student.AVATAR ? (
                           <span className="text-[10px] overflow-hidden">{String(student.AVATAR).substring(0,2)}</span>
                        ) : (
                          <User className="w-4 h-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-200 group-hover:text-cyan-400 transition-colors">{student.COMPLETO}</p>
                        <p className="text-xs text-slate-500">@{student.NICK}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="px-2 py-1 rounded-md bg-slate-700/50 text-xs font-medium text-slate-400 border border-slate-600/30 group-hover:border-cyan-500/30 transition-colors">
                      {student.EQUIPO || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell text-center text-slate-300">
                    {student.TOTALASIS}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-slate-100 group-hover:text-white transition-colors group-hover:scale-110 origin-center duration-200">
                    {Number(student.FINAL).toFixed(1)}
                  </td>
                  <td className="px-6 py-4 text-center">
                     <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shadow-sm transition-transform group-hover:scale-105 ${getStatusColor(student.Edo, Number(student.FINAL))}`}>
                       {student.Edo || (Number(student.FINAL) >= 6 ? 'Aprobado' : 'Reprobado')}
                     </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500 animate-pulse">
                  No se encontraron alumnos con los criterios seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-700/50 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-800/50">
        <div className="text-xs text-slate-500">
           Mostrando <span className="font-semibold text-slate-300">{Math.min(startIndex + 1, sortedStudents.length)}</span> a <span className="font-semibold text-slate-300">{Math.min(startIndex + ITEMS_PER_PAGE, sortedStudents.length)}</span> de <span className="font-semibold text-slate-300">{sortedStudents.length}</span> estudiantes
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1 || sortedStudents.length === 0}
            className="p-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 text-slate-400 hover:text-white"
            aria-label="Página anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-1">
             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let p = i + 1;
                if (totalPages > 5 && currentPage > 3) {
                   p = currentPage - 2 + i;
                }
                if (p > totalPages) return null;
                
                return (
                  <button
                    key={p}
                    onClick={() => setCurrentPage(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200 transform hover:scale-110 active:scale-95 ${
                      currentPage === p 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-cyan-500/30 border border-transparent' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {p}
                  </button>
                );
             })}
          </div>

          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || sortedStudents.length === 0}
            className="p-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 text-slate-400 hover:text-white"
            aria-label="Página siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const SortIcon = ({ column, currentSort }: { column: string, currentSort: any }) => {
    if (currentSort?.key !== column) return <div className="w-4" />;
    return currentSort.direction === 'asc' ? <ChevronUp className="w-3 h-3 text-cyan-500 animate-in slide-in-from-bottom-1 fade-in duration-200" /> : <ChevronDown className="w-3 h-3 text-cyan-500 animate-in slide-in-from-top-1 fade-in duration-200" />;
};