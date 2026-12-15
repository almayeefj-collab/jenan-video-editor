// سرعة الحركة داخل المشهد: لما يكون المشهد أطول من حركته، نبطّئها عشان تمشي مع الكلام
import {createContext, useContext} from 'react';
import {useCurrentFrame} from 'remotion';

export const Pace = createContext(1);

/** نفس useCurrentFrame لكن مضروب في سرعة المشهد */
export const useF = () => {
  const k = useContext(Pace);
  return useCurrentFrame() * k;
};
