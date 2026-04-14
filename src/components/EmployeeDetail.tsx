import React, { useState } from 'react';
import { Employee, SkillLevel } from '../types';
import { useData } from '../context/DataContext';
import { calculateTotalStars, calculateLineStars, getStarDisplay } from '../utils/calculations';

interface EmployeeDetailProps {
  employee: Employee;
  onClose: () => void;
}

const SKILL_LABELS: Record<SkillLevel, string> = {
  proficient: 'できる',
  trained: '習った',
  inexperienced: '未経験',
};

export const EmployeeDetail: React.FC<EmployeeDetailProps> = ({ employee, onClose }) => {
  const { lines, updateAssessment, isAdmin, employees } = useData();
  const [selectedSkill, setSelectedSkill] = useState<{ lineId: string; skillId: string } | null>(null);
  
  // Get the latest employee data from context to ensure UI updates
  const currentEmployee = employees.find(e => e.id === employee.id) || employee;

  const handleLevelChange = (lineId: string, skillId: string, level: SkillLevel) => {
    updateAssessment(employee.id, lineId, skillId, level);
  };

  const getSkillDescription = (lineId: string, skillId: string): string => {
    const line = lines.find((l) => l.id === lineId);
    const skill = line?.skills.find((s) => s.id === skillId);
    return skill?.description || '';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">{currentEmployee.name}</h2>
          <button onClick={onClose} className="text-2xl">&times;</button>
        </div>

        <div className="p-4">
          <div className="mb-4 space-y-1">
            <p><span className="font-semibold">社員ID:</span> {currentEmployee.employeeId}</p>
            <p><span className="font-semibold">部署:</span> {currentEmployee.department}</p>
            <p className="text-lg">
              <span className="font-semibold">合計★:</span> {getStarDisplay(calculateTotalStars(currentEmployee))}
            </p>
          </div>

          {lines.map((line) => {
            const lineAssessments = currentEmployee.assessments[line.id] || {};
            const lineStars = calculateLineStars(currentEmployee, line.id);

            return (
              <div key={line.id} className="mb-6 border rounded-lg p-4">
                <h3 className="font-bold text-lg mb-2">
                  {line.name} ★ {getStarDisplay(lineStars)}
                </h3>
                <div className="space-y-3">
                  {line.skills.map((skill) => {
                    const assessment = lineAssessments[skill.id];
                    const currentLevel = assessment?.level || 'inexperienced';

                    return (
                      <div key={skill.id} className="border-l-4 border-blue-300 pl-3">
                        <div className="flex justify-between items-start mb-1">
                          <button
                            onClick={() => setSelectedSkill({ lineId: line.id, skillId: skill.id })}
                            className="text-blue-600 underline text-left"
                          >
                            {skill.name}
                          </button>
                          <span className="text-sm font-semibold">{SKILL_LABELS[currentLevel]}</span>
                        </div>
                        {isAdmin && (
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {(['proficient', 'trained', 'inexperienced'] as SkillLevel[]).map((level) => (
                              <button
                                key={level}
                                onClick={() => handleLevelChange(line.id, skill.id, level)}
                                className={`px-3 py-1 rounded text-sm transition-colors ${
                                  currentLevel === level
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-200 hover:bg-gray-300'
                                }`}
                              >
                                {SKILL_LABELS[level]}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedSkill && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedSkill(null)}
        >
          <div className="bg-white rounded-lg p-6 max-w-md" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-2">
              {lines.find((l) => l.id === selectedSkill.lineId)?.skills.find((s) => s.id === selectedSkill.skillId)?.name}
            </h3>
            <p className="text-gray-700 mb-4">
              {getSkillDescription(selectedSkill.lineId, selectedSkill.skillId)}
            </p>
            <button
              onClick={() => setSelectedSkill(null)}
              className="w-full bg-blue-600 text-white py-2 rounded"
            >
              閉じる
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
