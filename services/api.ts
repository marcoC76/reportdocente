import { StudentData } from '../types';

export interface DataSource {
  id: string;
  name: string;
  url: string;
}

// AQUÍ PUEDES AGREGAR O EDITAR TUS URLs
export const DATA_SOURCES: DataSource[] = [
  { 
    id: 'source_1',
    name: 'Base de Datos Principal', 
    url: "https://script.googleusercontent.com/macros/echo?user_content_key=F50kUuixg_1_YNRBwi-XJB9Irsas9MzbLt4HIRZSSQW6mLPfwDXhVX1mvQ0tFXI9qN3e22ahv33gsDNlgmxmCNfjzRWAR42Hm5_BxDlH2jW0nuo2oDemN9CCS2h10ox_1xSncGQajx_ryfhECjZEnH7FvHuoCA3aY6oYh_uPeR7OGIv6mE7OArfLpHEi2SkZG7auUhcX8GvYge8pF1VBKFasVhBWVkFc&lib=MlfAK7sYzDUKhAPiLWJ3BQCiYTb7JmIRw"
  },
  { 
    id: 'source_2',
    name: 'Base de Datos 2', 
    url: "https://script.google.com/macros/s/AKfycby_mP3ow6lHHhp5KoZ2cp-JvapWOc6bCEDHQqEdko2k9D1Y-ali/exec"
  },
  { 
    id: 'source_3',
    name: 'Base de Datos 3', 
    url: "https://script.google.com/macros/s/AKfycbwh4AaAthKZ9R9n0aaYdXa4GnINTOWVImp1s9C5U6ZifKUBw6o2/exec"
  }
];

export const fetchStudentData = async (url: string): Promise<StudentData[]> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error fetching data: ${response.statusText}`);
    }
    const data = await response.json();
    
    // The API usually returns an object with a 'data' array or just the array.
    const students = Array.isArray(data) ? data : (data.data || []);

    return students.map((s: any) => normalizeStudent(s));
  } catch (error) {
    console.error("Failed to fetch student data:", error);
    throw error;
  }
};

const normalizeStudent = (raw: any): StudentData => {
  // Helper to safely parse numbers
  const num = (val: any) => {
    if (typeof val === 'number') return val;
    const parsed = parseFloat(val);
    return isNaN(parsed) ? 0 : parsed;
  };

  return {
    ...raw,
    FINAL: num(raw.FINAL),
    TOTALASIS: num(raw.TOTALASIS),
    PROMACT: num(raw.PROMACT),
    PROMCUES: num(raw.PROMCUES),
    PROYECTO: num(raw.PROYECTO),
    NUM: raw.NUM || 0,
    COMPLETO: raw.COMPLETO || "Desconocido",
    SEXO: raw.SEXO || "U",
    EQUIPO: raw.EQUIPO || "Sin Equipo",
    // Ensure AVATAR is a string to prevent substring() errors in UI
    AVATAR: raw.AVATAR !== undefined && raw.AVATAR !== null ? String(raw.AVATAR) : ""
  };
};