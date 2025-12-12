import React, { useEffect, useState, useMemo } from 'react';
import { fetchStudentData, DATA_SOURCES, DataSource } from './services/api';
import { StudentData } from './types';
import { 
  calculateStats, 
  getTeamPerformance, 
  getGroupPerformance, 
  getTopStudents 
} from './utils/stats';
import { StatCard } from './components/ui/StatCard';
import { 
  GradeDistributionChart, 
  TeamPerformanceChart, 
  GenderPieChart,
  CategoryRadarChart,
  LearningStylesChart
} from './components/charts/DashboardCharts';
import { RankingCard } from './components/RankingCard';
import { StudentTable } from './components/StudentTable';
import { FilterBar, FilterState } from './components/FilterBar';
import { StudentDetailModal } from './components/StudentDetailModal';
import { RiskListModal } from './components/RiskListModal';
import { GroupTeamDetailModal } from './components/GroupTeamDetailModal';
import { 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  RefreshCcw,
  Loader2,
  BarChart3,
  LayoutDashboard,
  Trophy,
  Layers,
  Medal,
  AlertTriangle,
  Star,
  BookOpen,
  Zap,
  Database
} from 'lucide-react';

const App: React.FC = () => {
  const [students, setStudents] = useState<StudentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  // Data Source State
  const [currentSource, setCurrentSource] = useState<DataSource>(DATA_SOURCES[0]);

  // Modal State
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);
  const [isRiskModalOpen, setIsRiskModalOpen] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<{ type: 'team' | 'group', name: string } | null>(null);

  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    team: 'all',
    gender: 'all',
    status: 'all',
    group: 'all',
    style: 'all',
    age: 'all'
  });

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStudentData(currentSource.url);
      setStudents(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError("No se pudieron cargar los datos. Verifique su conexión o la URL de la API.");
    } finally {
      setLoading(false);
    }
  };

  // Reload data when the source changes
  useEffect(() => {
    loadData();
  }, [currentSource]);

  const uniqueTeams = useMemo(() => {
    const teams = new Set(students.map(s => s.EQUIPO).filter(Boolean));
    return Array.from(teams).sort();
  }, [students]);

  const uniqueGenders = useMemo(() => {
    const genders = new Set(students.map(s => s.SEXO).filter(Boolean));
    return Array.from(genders).sort();
  }, [students]);

  const uniqueGroups = useMemo(() => {
    const groups = new Set(students.map(s => s.GRUPO).filter(Boolean));
    return Array.from(groups).sort();
  }, [students]);

  const uniqueStyles = useMemo(() => {
    const styles = new Set(students.map(s => s.ESTILO).filter(Boolean));
    return Array.from(styles).sort();
  }, [students]);

  const uniqueAges = useMemo(() => {
    const ages = Array.from(new Set(students.map(s => s.EDAD).filter((a) => a !== undefined && a !== null && a !== '')));
    return ages.sort((a, b) => Number(a) - Number(b));
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      if (filters.team !== 'all' && student.EQUIPO !== filters.team) return false;
      if (filters.gender !== 'all' && student.SEXO !== filters.gender) return false;
      if (filters.group !== 'all' && student.GRUPO !== filters.group) return false;
      if (filters.style !== 'all' && student.ESTILO !== filters.style) return false;
      if (filters.age !== 'all' && String(student.EDAD) !== filters.age) return false;
      if (filters.status !== 'all') {
        const grade = Number(student.FINAL);
        const isPassing = grade >= 6;
        if (filters.status === 'aprobado' && !isPassing) return false;
        if (filters.status === 'reprobado' && isPassing) return false;
      }
      return true;
    });
  }, [students, filters]);

  const stats = useMemo(() => calculateStats(filteredStudents), [filteredStudents]);

  const teamRankingData = useMemo(() => {
    return getTeamPerformance(filteredStudents).slice(0, 10).map((t, i) => ({
      id: t.name,
      name: t.name,
      value: t.average,
      count: t.count
    }));
  }, [filteredStudents]);

  const groupRankingData = useMemo(() => {
    return getGroupPerformance(filteredStudents).slice(0, 5).map((g, i) => ({
      id: g.name,
      name: g.name,
      value: g.average,
      count: g.count
    }));
  }, [filteredStudents]);

  const studentRankingData = useMemo(() => {
    return getTopStudents(filteredStudents).slice(0, 10).map((s, i) => ({
      id: i,
      name: s.name,
      subtext: s.subtext,
      value: s.average
    }));
  }, [filteredStudents]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ 
      team: 'all', 
      gender: 'all', 
      status: 'all',
      group: 'all',
      style: 'all',
      age: 'all'
    });
  };

  const handleStudentClick = (student: StudentData) => {
    setSelectedStudent(student);
  };

  const handleSourceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const source = DATA_SOURCES.find(s => s.id === selectedId);
    if (source) {
      setCurrentSource(source);
      // Reset filters when changing source to avoid confusion
      clearFilters();
    }
  };

  if (loading && !students.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-cyan-500 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">Cargando datos del sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 pb-10">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-2xl shadow-black/20">
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center h-auto sm:h-16 py-3 sm:py-0 gap-3 sm:gap-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl shadow-lg shadow-cyan-500/20">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                 <h1 className="text-xl font-bold text-white tracking-tight">Panel Académico</h1>
                 <p className="text-xs text-slate-400 hidden sm:block">Reporte de Rendimiento</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
              {/* API Source Selector */}
              <div className="relative group w-full sm:w-auto">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-cyan-400 transition-colors">
                  <Database className="w-4 h-4" />
                </div>
                <select 
                  value={currentSource.id}
                  onChange={handleSourceChange}
                  className="w-full sm:w-64 appearance-none pl-9 pr-8 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 hover:bg-slate-700/50 transition-all cursor-pointer shadow-sm"
                >
                  {DATA_SOURCES.map(source => (
                    <option key={source.id} value={source.id}>
                      {source.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                   <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                   </svg>
                </div>
              </div>

              <div className="flex items-center gap-3">
                 <span className="text-xs text-slate-500 hidden lg:inline-block font-mono">
                  {lastUpdated ? `${lastUpdated.toLocaleTimeString()}` : ''}
                </span>
                <button 
                  onClick={loadData}
                  disabled={loading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 text-sm font-medium text-slate-300 transition-all hover:text-white disabled:opacity-50 hover:shadow-lg hover:shadow-cyan-500/10 active:scale-95 whitespace-nowrap"
                  title="Recargar datos"
                >
                  <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-500' : ''}`} />
                  <span className="hidden sm:inline">Actualizar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {error ? (
          <div className="bg-rose-950/20 border border-rose-900/50 rounded-xl p-6 text-center animate-in fade-in zoom-in-95">
            <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-rose-400 mb-2">Error de Conexión</h3>
            <p className="text-rose-300/80 mb-4">{error}</p>
            <p className="text-xs text-slate-500 mb-4">Fuente: {currentSource.name}</p>
            <button 
              onClick={loadData}
              className="px-4 py-2 bg-rose-900/50 hover:bg-rose-900 border border-rose-700 rounded-lg text-rose-100 font-medium transition-colors"
            >
              Intentar Nuevamente
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* BENTO GRID LAYOUT */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 auto-rows-[minmax(140px,auto)]">
              
              {/* 1. FILTERS (Full Width) */}
              <div className="col-span-full">
                <FilterBar 
                  filters={filters} 
                  onFilterChange={handleFilterChange}
                  teams={uniqueTeams}
                  genders={uniqueGenders}
                  groups={uniqueGroups}
                  styles={uniqueStyles}
                  ages={uniqueAges}
                  onClear={clearFilters}
                  resultCount={filteredStudents.length}
                />
              </div>

              {/* 2. PRIMARY STATS (Top Row) */}
              <StatCard 
                title="Total Alumnos" 
                value={stats.totalStudents} 
                icon={Users} 
                color="from-blue-500 to-cyan-500" 
              />
              <StatCard 
                title="Promedio General" 
                value={stats.averageGrade.toFixed(2)} 
                icon={BarChart3} 
                color="from-violet-500 to-purple-500"
                trend={stats.averageGrade >= 8 ? "Excelente" : stats.averageGrade >= 6 ? "Regular" : "Atención"}
                trendUp={stats.averageGrade >= 6}
              />
              <StatCard 
                title="Tasa Aprobación" 
                value={`${stats.passRate.toFixed(1)}%`} 
                icon={GraduationCap} 
                color="from-emerald-400 to-green-500"
                trend={stats.passRate > 80 ? "Alta eficiencia" : "Requiere mejora"}
                trendUp={stats.passRate > 80}
              />
               <StatCard 
                title="Alumnos en Riesgo" 
                value={stats.riskCount} 
                icon={AlertTriangle} 
                color="from-rose-500 to-red-600"
                trend="Promedio < 6.0"
                trendUp={false}
                onClick={() => setIsRiskModalOpen(true)}
              />

              {/* 3. MAIN CHARTS & RANKINGS (Interlocked) */}
              
              {/* Grade Distribution: Large Square (2x2) */}
              <div className="md:col-span-2 xl:col-span-2 xl:row-span-2 bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700/50 min-h-[400px]">
                 <GradeDistributionChart students={filteredStudents} />
              </div>

              {/* Top Students: Tall List (1x2) */}
              <RankingCard 
                title="Top Alumnos" 
                icon={Medal} 
                items={studentRankingData} 
                className="md:col-span-1 xl:col-span-1 xl:row-span-2 h-full min-h-[400px]"
              />

              {/* Gender: Small Square (1x1) */}
              <div className="md:col-span-1 bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700/50 min-h-[200px]">
                 <GenderPieChart students={filteredStudents} />
              </div>
              
              {/* Learning Styles: Small Square (1x1) -> Fills the gap below Gender in 4-col layout */}
               <div className="md:col-span-1 bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700/50 min-h-[200px]">
                <LearningStylesChart students={filteredStudents} />
              </div>

              {/* 4. SECONDARY STATS LINE (1 Row) */}
               <StatCard 
                title="Asistencia Prom." 
                value={`${stats.attendanceRate.toFixed(1)}%`} 
                icon={CalendarCheck} 
                color="from-orange-400 to-amber-500" 
              />
              <StatCard 
                title="Excelencia" 
                value={stats.excellenceCount} 
                icon={Star} 
                color="from-yellow-400 to-amber-500"
                trend="Promedio >= 9.0"
                trendUp={true}
              />
              <StatCard 
                title="Prom. Proyectos" 
                value={stats.avgProject.toFixed(1)} 
                icon={BookOpen} 
                color="from-pink-500 to-rose-400" 
              />
              <StatCard 
                title="Puntos Extra" 
                value={`+${stats.avgExtraPoints.toFixed(1)}`} 
                icon={Zap} 
                color="from-lime-400 to-green-500" 
              />

              {/* 5. TEAM & GROUP ANALYSIS */}
              
              {/* Team Performance: Wide (2 cols) */}
              <div className="md:col-span-2 bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700/50 min-h-[300px]">
                 <TeamPerformanceChart students={filteredStudents} />
              </div>

              {/* Category Radar: 1 col */}
              <div className="md:col-span-1 bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700/50 min-h-[300px]">
                <CategoryRadarChart students={filteredStudents} />
              </div>

              {/* Team Ranking: 1 col */}
               <RankingCard 
                  title="Top Equipos" 
                  icon={Trophy} 
                  items={teamRankingData} 
                  showCount={true}
                  onItemClick={(item) => setSelectedEntity({ type: 'team', name: item.name })}
                  className="md:col-span-1 h-full min-h-[300px]"
                />
              
              {/* Group Ranking: 1 col */}
              <RankingCard 
                  title="Top Grupos" 
                  icon={Layers} 
                  items={groupRankingData} 
                  showCount={true}
                  onItemClick={(item) => setSelectedEntity({ type: 'group', name: item.name })}
                  className="md:col-span-1 h-full min-h-[300px]"
              />

              {/* 6. DATA TABLE (Full Width) */}
              <div className="col-span-full mt-4">
                <StudentTable 
                    students={filteredStudents} 
                    onStudentClick={handleStudentClick}
                  />
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Student Detail Modal */}
      <StudentDetailModal 
        student={selectedStudent} 
        isOpen={!!selectedStudent} 
        onClose={() => setSelectedStudent(null)} 
      />

      {/* Risk Students List Modal */}
      <RiskListModal
        students={filteredStudents} 
        isOpen={isRiskModalOpen}
        onClose={() => setIsRiskModalOpen(false)}
        onStudentClick={handleStudentClick}
      />

      {/* Group/Team Detail Modal */}
      {selectedEntity && (
        <GroupTeamDetailModal
          title={selectedEntity.name}
          type={selectedEntity.type}
          allStudents={students} 
          isOpen={!!selectedEntity}
          onClose={() => setSelectedEntity(null)}
          onStudentClick={(student) => {
             setSelectedStudent(student);
          }}
        />
      )}
    </div>
  );
};

export default App;