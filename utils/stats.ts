import { StudentData, DashboardStats } from '../types';

export const calculateStats = (students: StudentData[]): DashboardStats => {
  if (students.length === 0) {
    return {
      totalStudents: 0,
      averageGrade: 0,
      passRate: 0,
      bestTeam: 'N/A',
      attendanceRate: 0,
      riskCount: 0,
      excellenceCount: 0,
      avgProject: 0,
      avgExtraPoints: 0,
    };
  }

  const totalStudents = students.length;
  const totalGrade = students.reduce((acc, s) => acc + (s.FINAL as number), 0);
  const averageGrade = totalGrade / totalStudents;

  // Passing logic
  const passedCount = students.filter(s => (s.FINAL as number) >= 6).length;
  const passRate = (passedCount / totalStudents) * 100;

  // New Metrics Calculation
  const riskCount = students.filter(s => (s.FINAL as number) < 6).length;
  const excellenceCount = students.filter(s => (s.FINAL as number) >= 9).length;
  
  const totalProject = students.reduce((acc, s) => acc + (s.PROYECTO as number), 0);
  const avgProject = totalProject / totalStudents;

  const totalExtra = students.reduce((acc, s) => acc + (s.PUNTOEX1 as number) + (s.PUNTOEX2 as number), 0);
  const avgExtraPoints = totalExtra / totalStudents;

  // Calculate Best Team
  const teamScores: Record<string, { total: number; count: number }> = {};
  students.forEach(s => {
    const team = s.EQUIPO;
    if (!team) return;
    if (!teamScores[team]) teamScores[team] = { total: 0, count: 0 };
    teamScores[team].total += (s.FINAL as number);
    teamScores[team].count += 1;
  });

  let bestTeam = 'N/A';
  let maxAvg = -1;

  Object.entries(teamScores).forEach(([team, data]) => {
    const avg = data.total / data.count;
    if (avg > maxAvg) {
      maxAvg = avg;
      bestTeam = team;
    }
  });

  // Attendance Rate
  const totalAttendance = students.reduce((acc, s) => acc + (s.TOTALASIS as number), 0);
  const avgAttendance = totalAttendance / totalStudents; 
  // If we assume max is 12 (Dia 1-12) based on typical data structure
  const attendanceRate = (avgAttendance / 12) * 100;

  return {
    totalStudents,
    averageGrade,
    passRate,
    bestTeam,
    attendanceRate,
    riskCount,
    excellenceCount,
    avgProject,
    avgExtraPoints
  };
};

export const getGenderData = (students: StudentData[]) => {
  const counts: Record<string, number> = {};
  students.forEach(s => {
    const sex = s.SEXO || 'Desconocido';
    counts[sex] = (counts[sex] || 0) + 1;
  });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
};

export const getGradeDistribution = (students: StudentData[]) => {
  const ranges = [
    { name: '0-5 (Rep)', min: 0, max: 5.9, count: 0, fill: '#ef4444' },
    { name: '6-7 (Reg)', min: 6, max: 7.9, count: 0, fill: '#f59e0b' },
    { name: '8-9 (Bien)', min: 8, max: 9.9, count: 0, fill: '#3b82f6' },
    { name: '10 (Exc)', min: 10, max: 10, count: 0, fill: '#22c55e' },
  ];

  students.forEach(s => {
    const grade = s.FINAL as number;
    const range = ranges.find(r => grade >= r.min && grade <= r.max);
    if (range) range.count++;
  });

  return ranges;
};

export const getTeamPerformance = (students: StudentData[]) => {
  const teamStats: Record<string, { total: number; count: number }> = {};
  students.forEach(s => {
    const team = s.EQUIPO || 'Sin Equipo';
    if (!teamStats[team]) teamStats[team] = { total: 0, count: 0 };
    teamStats[team].total += (s.FINAL as number);
    teamStats[team].count += 1;
  });

  return Object.entries(teamStats)
    .map(([name, { total, count }]) => ({
      name,
      average: parseFloat((total / count).toFixed(1)),
      count: count
    }))
    .sort((a, b) => b.average - a.average);
};

export const getGroupPerformance = (students: StudentData[]) => {
  const groupStats: Record<string, { total: number; count: number }> = {};
  students.forEach(s => {
    const group = s.GRUPO || 'Sin Grupo';
    if (!groupStats[group]) groupStats[group] = { total: 0, count: 0 };
    groupStats[group].total += (s.FINAL as number);
    groupStats[group].count += 1;
  });

  return Object.entries(groupStats)
    .map(([name, { total, count }]) => ({
      name,
      average: parseFloat((total / count).toFixed(1)),
      count: count
    }))
    .sort((a, b) => b.average - a.average);
};

export const getTopStudents = (students: StudentData[]) => {
  return [...students]
    .sort((a, b) => (b.FINAL as number) - (a.FINAL as number))
    .map(s => ({
      name: s.COMPLETO,
      average: s.FINAL as number,
      subtext: s.EQUIPO || 'Sin Equipo'
    }));
};

export const getAveragesByCategory = (students: StudentData[]) => {
  if (students.length === 0) return [];
  
  const categories = [
    { key: 'PROMACT', name: 'Actividades', fullMark: 10 },
    { key: 'PROMCUES', name: 'Cuestion', fullMark: 10 },
    { key: 'PROYECTO', name: 'Proyecto', fullMark: 10 },
    { key: 'BITACORA', name: 'Bitácora', fullMark: 10 },
  ];

  return categories.map(cat => {
    const total = students.reduce((sum, s) => sum + Number(s[cat.key] || 0), 0);
    const average = total / students.length;
    return {
      subject: cat.name,
      A: Number(average.toFixed(1)),
      fullMark: cat.fullMark
    };
  });
};

export const getLearningStylesData = (students: StudentData[]) => {
  const counts: Record<string, number> = {};
  students.forEach(s => {
    const style = s.ESTILO || 'Desconocido';
    counts[style] = (counts[style] || 0) + 1;
  });

  const COLORS = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];
  
  return Object.entries(counts)
    .map(([name, value], index) => ({
      name,
      count: value,
      fill: COLORS[index % COLORS.length]
    }))
    .sort((a, b) => b.count - a.count);
};