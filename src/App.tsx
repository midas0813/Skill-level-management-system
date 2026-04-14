import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { EmployeeList } from './components/EmployeeList';
import { EmployeeDetail } from './components/EmployeeDetail';
import { AdminPanel } from './components/AdminPanel';
import { Employee } from './types';

const AppContent: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const { isAdmin, toggleAdminMode } = useData();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">スキル管理システム</h1>
          <div className="flex gap-2">
            {isAdmin && (
              <button
                onClick={() => setShowAdminPanel(true)}
                className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold"
              >
                管理画面
              </button>
            )}
            <button
              onClick={toggleAdminMode}
              className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold"
            >
              {isAdmin ? '閲覧モード' : '管理者モード'}
            </button>
          </div>
        </div>
      </header>

      <main>
        <EmployeeList onSelectEmployee={setSelectedEmployee} />
      </main>

      {selectedEmployee && (
        <EmployeeDetail
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}

      {showAdminPanel && (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
};

export default App;
