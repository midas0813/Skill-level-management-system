import { SkillLevel, Employee, Line } from '../types';

export const SKILL_VALUES: Record<SkillLevel, number> = {
  proficient: 1.0,
  trained: 0.25,
  inexperienced: 0,
};

export const calculateLineStars = (
  employee: Employee,
  lineId: string
): number => {
  const lineAssessments = employee.assessments[lineId];
  if (!lineAssessments) return 0;

  return Object.values(lineAssessments).reduce((sum, assessment) => {
    return sum + SKILL_VALUES[assessment.level];
  }, 0);
};

export const calculateTotalStars = (employee: Employee): number => {
  return Object.keys(employee.assessments).reduce((sum, lineId) => {
    return sum + calculateLineStars(employee, lineId);
  }, 0);
};

export const getStarDisplay = (stars: number): string => {
  return stars.toFixed(2);
};
