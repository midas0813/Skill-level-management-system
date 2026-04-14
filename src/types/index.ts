export type SkillLevel = 'proficient' | 'trained' | 'inexperienced';

export interface Skill {
  id: string;
  name: string;
  description: string;
}

export interface Line {
  id: string;
  name: string;
  skills: Skill[];
}

export interface SkillAssessment {
  skillId: string;
  level: SkillLevel;
}

export interface Employee {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  assessments: Record<string, Record<string, SkillAssessment>>;
  isActive?: boolean;
}

export interface AppData {
  employees: Employee[];
  lines: Line[];
}
