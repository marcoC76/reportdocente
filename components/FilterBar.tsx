import React from 'react';
import { Filter, X, Users } from 'lucide-react';

export interface FilterState {
  team: string;
  gender: string;
  status: string;
  group: string;
  style: string;
  age: string;
}

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: string) => void;
  teams: string[];
  genders: string[];
  groups: string[];
  styles: string[];
  ages: (string | number)[];
  onClear: () => void;
  resultCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({ 
  filters, 
  onFilterChange, 
  teams, 
  genders,
  groups,
  styles,
  ages,
  onClear,
  resultCount
}) => {
  const hasActiveFilters = 
    filters.team !== 'all' || 
    filters.gender !== 'all' || 
    filters.status !== 'all' ||
    filters.group !== 'all' ||
    filters.style !== 'all' ||
    filters.age !== 'all';

  const selectClass = "w-full appearance-none pl-3 pr-8 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 rounded-lg text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md hover:shadow-cyan-500/5";
  const iconClass = "pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500 transition-colors group-hover:text-cyan-500/70";

  return (
    <div className="bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700/50 mb-8 transition-all hover:border-slate-600/50">
      <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
        
        {/* Filter Inputs Container */}
        <div className="flex flex-col sm:flex-row items-start gap-3 flex-1 w-full">
          {/* Label */}
          <div className="flex items-center gap-2 text-slate-400 mr-2 min-w-fit mt-2 sm:mt-0">
            <div className="p-1.5 bg-cyan-500/10 rounded-md text-cyan-400 border border-cyan-500/20 shadow-sm shadow-cyan-500/10">
               <Filter className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold text-slate-300 hidden sm:inline">Filtrar:</span>
          </div>
          
          {/* Grid of Selects */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:flex xl:flex-wrap gap-3 w-full">
            
            {/* Team Filter */}
            <div className="relative min-w-[140px] group">
              <select value={filters.team} onChange={(e) => onFilterChange('team', e.target.value)} className={selectClass}>
                <option value="all">Equipo</option>
                {teams.map(team => <option key={team} value={team}>{team}</option>)}
              </select>
              <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>

            {/* Gender Filter */}
            <div className="relative min-w-[120px] group">
              <select value={filters.gender} onChange={(e) => onFilterChange('gender', e.target.value)} className={selectClass}>
                <option value="all">Género</option>
                {genders.map(gender => <option key={gender} value={gender}>{gender === 'M' ? 'Masculino' : gender === 'F' ? 'Femenino' : gender}</option>)}
              </select>
               <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>

             {/* Group Filter */}
             <div className="relative min-w-[100px] group">
              <select value={filters.group} onChange={(e) => onFilterChange('group', e.target.value)} className={selectClass}>
                <option value="all">Grupo</option>
                {groups.map(group => <option key={group} value={group}>{group}</option>)}
              </select>
               <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>

            {/* Style Filter */}
            <div className="relative min-w-[120px] group">
              <select value={filters.style} onChange={(e) => onFilterChange('style', e.target.value)} className={selectClass}>
                <option value="all">Estilo</option>
                {styles.map(style => <option key={style} value={style}>{style}</option>)}
              </select>
               <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>

             {/* Age Filter */}
             <div className="relative min-w-[100px] group">
              <select value={filters.age} onChange={(e) => onFilterChange('age', e.target.value)} className={selectClass}>
                <option value="all">Edad</option>
                {ages.map(age => <option key={age} value={String(age)}>{age} años</option>)}
              </select>
               <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>

            {/* Status Filter */}
            <div className="relative min-w-[140px] group">
              <select value={filters.status} onChange={(e) => onFilterChange('status', e.target.value)} className={selectClass}>
                <option value="all">Estado</option>
                <option value="aprobado">Aprobado (≥6)</option>
                <option value="reprobado">Reprobado (&lt;6)</option>
              </select>
               <div className={iconClass}><svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg></div>
            </div>
          </div>
        </div>

        {/* Right Side Info & Clear */}
        <div className="flex items-center justify-between sm:justify-end gap-4 border-t xl:border-t-0 border-slate-700/50 pt-3 xl:pt-2 w-full xl:w-auto">
          <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-700 whitespace-nowrap shadow-inner">
             <Users className="w-4 h-4 text-cyan-500 animate-pulse" />
             <span className="font-semibold text-slate-200">{resultCount}</span>
             <span className="hidden sm:inline">registros</span>
          </div>

          {hasActiveFilters && (
            <button 
              onClick={onClear}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition-all border border-rose-500/20 whitespace-nowrap hover:scale-105 active:scale-95 group"
            >
              <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform duration-300" />
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};