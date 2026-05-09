import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CollegeBasic {
  id: string;
  name: string;
}

interface CompareState {
  colleges: CollegeBasic[];
  addCollege: (college: CollegeBasic) => void;
  removeCollege: (id: string) => void;
  clearCompare: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set) => ({
      colleges: [],
      addCollege: (college) => set((state) => {
        if (state.colleges.find(c => c.id === college.id)) return state;
        if (state.colleges.length >= 4) return state; // max 4 colleges
        return { colleges: [...state.colleges, college] };
      }),
      removeCollege: (id) => set((state) => ({
        colleges: state.colleges.filter(c => c.id !== id)
      })),
      clearCompare: () => set({ colleges: [] }),
    }),
    {
      name: 'compare-storage',
    }
  )
);
