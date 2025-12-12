export interface StudentData {
  NUM: number | string;
  EDAD: number | string;
  SEXO: string; // 'F' | 'M'
  AVATAR: string;
  ESTILO: string;
  NICK: string;
  ID: string;
  COMPLETO: string; // Name
  EQUIPO: string;
  GRUPO: string;
  // Attendance
  TOTALASIS: number | string;
  // Activities
  PROMACT: number | string; // Average Activity
  // Questionnaires
  PROMCUES: number | string; // Average Questionnaire
  // Others
  BITACORA: number | string;
  PROYECTO: number | string;
  // Final Grades
  CALI: number | string;
  PUNTOEX2: number | string;
  PUNTOEX1: number | string;
  FINAL: number | string;
  Edo: string; // Status e.g., 'Aprobado' | 'Reprobado' | etc.
  
  // Allow index signature for dynamic fields
  [key: string]: any;
}

export interface DashboardStats {
  totalStudents: number;
  averageGrade: number;
  passRate: number;
  bestTeam: string;
  attendanceRate: number;
  // New metrics
  riskCount: number;      // Students with < 6
  excellenceCount: number; // Students with >= 9
  avgProject: number;     // Average Project Score
  avgExtraPoints: number; // Average Extra Points (PUNTOEX1 + PUNTOEX2)
}