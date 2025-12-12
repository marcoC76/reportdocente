import React from 'react';
import { StudentData } from '../types';
import { X, AlertTriangle, User, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface RiskListModalProps {
  students: StudentData[];
  isOpen: boolean;
  onClose: () => void;
  onStudentClick?: (student: StudentData) => void;
}

export const RiskListModal: React.FC<RiskListModalProps> = ({ students, isOpen, onClose, onStudentClick }) => {
  if (!isOpen) return null;

  // Filter explicitly for risk students (grade < 6)
  const riskStudents = students.filter(s => Number(s.FINAL) < 6).sort((a, b) => Number(a.FINAL) - Number(b.FINAL));

  const handleDownloadPDF = () => {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.setTextColor(225, 29, 72); // Rose-600 color
    doc.text("Reporte de Alumnos en Riesgo Académico", 14, 22);

    // Metadata
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Fecha de emisión: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`, 14, 30);
    doc.text(`Total de alumnos en riesgo: ${riskStudents.length}`, 14, 35);
    
    // Define columns and rows
    const tableColumn = ["Nombre", "Grupo", "Equipo", "Asistencia", "Promedio Final"];
    const tableRows = riskStudents.map(student => [
      student.COMPLETO,
      student.GRUPO,
      student.EQUIPO || 'N/A',
      student.TOTALASIS,
      Number(student.FINAL).toFixed(1)
    ]);

    // Generate table
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      theme: 'grid',
      headStyles: { 
        fillColor: [225, 29, 72], // Rose-600
        textColor: 255,
        fontStyle: 'bold',
        halign: 'center'
      },
      columnStyles: {
        4: { halign: 'center', fontStyle: 'bold', textColor: [225, 29, 72] }, // Center grade column and make it red
        3: { halign: 'center' } // Center attendance
      },
      styles: {
        fontSize: 10,
        cellPadding: 4,
        overflow: 'linebreak'
      },
      alternateRowStyles: {
        fillColor: [255, 241, 242] // Rose-50
      }
    });

    // Save
    doc.save(`alumnos_riesgo_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity" onClick={onClose}>
      <div className="bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col border border-rose-900/50 animate-in fade-in zoom-in duration-200" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="relative bg-gradient-to-r from-rose-950 to-slate-900 p-6 border-b border-rose-900/30 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-rose-500/20 rounded-lg border border-rose-500/30">
                    <AlertTriangle className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">Alumnos en Riesgo</h2>
                    <p className="text-xs text-rose-300">Promedio menor a 6.0</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <button 
                    onClick={handleDownloadPDF}
                    className="flex items-center gap-2 px-3 py-2 bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 hover:text-white rounded-lg border border-rose-500/30 transition-all active:scale-95 group"
                    title="Descargar lista en PDF"
                >
                    <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                    <span className="text-xs font-bold hidden sm:inline">PDF</span>
                </button>
                <button 
                    onClick={onClose}
                    className="p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-colors border border-slate-700/50 text-slate-400 hover:text-white"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-0 custom-scrollbar bg-slate-900">
            {riskStudents.length > 0 ? (
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-950/50 sticky top-0 z-10 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-3 border-b border-slate-800">Alumno</th>
                            <th className="px-6 py-3 border-b border-slate-800">Grupo</th>
                            <th className="px-6 py-3 border-b border-slate-800 text-right">Promedio</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {riskStudents.map((student) => (
                            <tr 
                                key={student.ID || student.NUM} 
                                className="hover:bg-rose-900/10 transition-colors cursor-pointer group"
                                onClick={() => {
                                    if(onStudentClick) onStudentClick(student);
                                    onClose(); // Optional: close list when opening detail
                                }}
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-rose-400 font-bold text-xs shrink-0 ring-1 ring-rose-500/30">
                                            {student.AVATAR ? (
                                                <span className="text-[10px]">{String(student.AVATAR).substring(0,2)}</span>
                                            ) : (
                                                <User className="w-4 h-4" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-200 group-hover:text-rose-400 transition-colors">{student.COMPLETO}</p>
                                            <p className="text-xs text-slate-500">@{student.NICK}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-400">
                                    {student.GRUPO}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20">
                                        {Number(student.FINAL).toFixed(1)}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="flex flex-col items-center justify-center h-48 text-slate-500">
                    <AlertTriangle className="w-10 h-10 mb-2 opacity-20" />
                    <p>No hay alumnos en riesgo.</p>
                </div>
            )}
        </div>
        
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center text-xs text-slate-500">
            <span>Total: {riskStudents.length} alumnos</span>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">Cerrar</button>
        </div>
      </div>
    </div>
  );
};