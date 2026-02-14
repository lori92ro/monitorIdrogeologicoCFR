import { create } from 'zustand';

interface FilterState {
  sensorType: string;
  provincia: string;
  zona: string;
  search: string;
  setSensorType: (type: string) => void;
  setProvincia: (prov: string) => void;
  setZona: (zona: string) => void;
  setSearch: (search: string) => void;
  reset: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  sensorType: 'idro',
  provincia: '',
  zona: '',
  search: '',
  setSensorType: (sensorType) => set({ sensorType }),
  setProvincia: (provincia) => set({ provincia }),
  setZona: (zona) => set({ zona }),
  setSearch: (search) => set({ search }),
  reset: () => set({ sensorType: 'idro', provincia: '', zona: '', search: '' }),
}));
