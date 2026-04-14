import React, { useState } from 'react';
import { EmployeeManagement } from './EmployeeManagement';
import { LineManagement } from './LineManagement';
import { SkillManagement } from './SkillManagement';

type AdminTab = 'employees' | 'lines' | 'skills';

interface AdminPanelProps {
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('employees');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        <div className="sticky top-0 bg-white border-b p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">管理者画面</h2>
          <button onClick={onClose} className="text-2xl">&times;</button>
        </div>

        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('employees')}
            className={`flex-1 px-4 py-3 font-semibold ${
              activeTab === 'employees'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            従業員管理
          </button>
          <button
            onClick={() => setActiveTab('lines')}
            className={`flex-1 px-4 py-3 font-semibold ${
              activeTab === 'lines'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            ライン管理
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`flex-1 px-4 py-3 font-semibold ${
              activeTab === 'skills'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            スキル管理
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'employees' && <EmployeeManagement />}
          {activeTab === 'lines' && <LineManagement />}
          {activeTab === 'skills' && <SkillManagement />}
        </div>
      </div>
    </div>
  );
};
