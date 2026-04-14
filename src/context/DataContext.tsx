import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppData, Employee, Line, SkillLevel } from '../types';
import mockData from '../data/mockData.json';

interface DataContextType {
  employees: Employee[];
  lines: Line[];
  updateAssessment: (employeeId: string, lineId: string, skillId: string, level: SkillLevel) => void;
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  addLine: (line: Omit<Line, 'id'>) => void;
  updateLine: (id: string, line: Partial<Line>) => void;
  deleteLine: (id: string) => void;
  addSkill: (lineId: string, skill: Omit<Skill, 'id'>) => void;
  updateSkill: (lineId: string, skillId: string, skill: Partial<Skill>) => void;
  deleteSkill: (lineId: string, skillId: string) => void;
  isAdmin: boolean;
  toggleAdminMode: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>({ employees: [], lines: [] });
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setData(mockData as AppData);
  }, []);

  const updateAssessment = (
    employeeId: string,
    lineId: string,
    skillId: string,
    level: SkillLevel
  ) => {
    setData((prev) => ({
      ...prev,
      employees: prev.employees.map((emp) => {
        if (emp.id !== employeeId) return emp;
        
        return {
          ...emp,
          assessments: {
            ...emp.assessments,
            [lineId]: {
              ...(emp.assessments[lineId] || {}),
              [skillId]: { skillId, level },
            },
          },
        };
      }),
    }));
  };

  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee = {
      ...employee,
      id: `emp-${Date.now()}`,
      assessments: employee.assessments || {},
    };
    setData((prev) => ({
      ...prev,
      employees: [...prev.employees, newEmployee],
    }));
  };

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setData((prev) => ({
      ...prev,
      employees: prev.employees.map((emp) =>
        emp.id === id ? { ...emp, ...updates } : emp
      ),
    }));
  };

  const deleteEmployee = (id: string) => {
    setData((prev) => ({
      ...prev,
      employees: prev.employees.filter((emp) => emp.id !== id),
    }));
  };

  const addLine = (line: Omit<Line, 'id'>) => {
    const newLine = {
      ...line,
      id: `line-${Date.now()}`,
    };
    setData((prev) => ({
      ...prev,
      lines: [...prev.lines, newLine],
    }));
  };

  const updateLine = (id: string, updates: Partial<Line>) => {
    setData((prev) => ({
      ...prev,
      lines: prev.lines.map((line) =>
        line.id === id ? { ...line, ...updates } : line
      ),
    }));
  };

  const deleteLine = (id: string) => {
    setData((prev) => ({
      ...prev,
      lines: prev.lines.filter((line) => line.id !== id),
      employees: prev.employees.map((emp) => {
        const { [id]: removed, ...remainingAssessments } = emp.assessments;
        return { ...emp, assessments: remainingAssessments };
      }),
    }));
  };

  const addSkill = (lineId: string, skill: Omit<Skill, 'id'>) => {
    const newSkill = {
      ...skill,
      id: `skill-${Date.now()}`,
    };
    setData((prev) => ({
      ...prev,
      lines: prev.lines.map((line) =>
        line.id === lineId
          ? { ...line, skills: [...line.skills, newSkill] }
          : line
      ),
    }));
  };

  const updateSkill = (lineId: string, skillId: string, updates: Partial<Skill>) => {
    setData((prev) => ({
      ...prev,
      lines: prev.lines.map((line) =>
        line.id === lineId
          ? {
              ...line,
              skills: line.skills.map((skill) =>
                skill.id === skillId ? { ...skill, ...updates } : skill
              ),
            }
          : line
      ),
    }));
  };

  const deleteSkill = (lineId: string, skillId: string) => {
    setData((prev) => ({
      ...prev,
      lines: prev.lines.map((line) =>
        line.id === lineId
          ? { ...line, skills: line.skills.filter((s) => s.id !== skillId) }
          : line
      ),
      employees: prev.employees.map((emp) => {
        if (emp.assessments[lineId]) {
          const { [skillId]: removed, ...remainingSkills } = emp.assessments[lineId];
          return {
            ...emp,
            assessments: {
              ...emp.assessments,
              [lineId]: remainingSkills,
            },
          };
        }
        return emp;
      }),
    }));
  };

  const toggleAdminMode = () => setIsAdmin(!isAdmin);

  return (
    <DataContext.Provider
      value={{
        ...data,
        updateAssessment,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        addLine,
        updateLine,
        deleteLine,
        addSkill,
        updateSkill,
        deleteSkill,
        isAdmin,
        toggleAdminMode,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
