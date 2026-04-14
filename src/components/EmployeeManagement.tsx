import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Employee } from '../types';

export const EmployeeManagement: React.FC = () => {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    employeeId: '',
    department: '',
    isActive: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateEmployee(editingId, formData);
      setEditingId(null);
    } else {
      addEmployee({ ...formData, assessments: {} });
      setIsAdding(false);
    }
    setFormData({ name: '', employeeId: '', department: '', isActive: true });
  };

  const handleEdit = (emp: Employee) => {
    setEditingId(emp.id);
    setFormData({
      name: emp.name,
      employeeId: emp.employeeId,
      department: emp.department,
      isActive: emp.isActive ?? true,
    });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({ name: '', employeeId: '', department: '', isActive: true });
  };

  const handleDelete = (id: string) => {
    if (confirm('この従業員を削除してもよろしいですか？')) {
      deleteEmployee(id);
    }
  };

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-bold">従業員一覧</h3>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + 新規追加
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-gray-50">
          <h4 className="font-bold mb-3">{editingId ? '従業員編集' : '新規従業員登録'}</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold mb-1">名前</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">社員ID</label>
              <input
                type="text"
                value={formData.employeeId}
                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">部署</label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="mr-2"
              />
              <label className="text-sm font-semibold">在籍中</label>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {editingId ? '更新' : '登録'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                キャンセル
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {employees.map((emp) => (
          <div key={emp.id} className="p-3 border rounded-lg flex justify-between items-center hover:bg-gray-50">
            <div>
              <div className="font-semibold">{emp.name}</div>
              <div className="text-sm text-gray-600">
                ID: {emp.employeeId} | 部署: {emp.department}
                {emp.isActive === false && <span className="ml-2 text-red-600">(退職)</span>}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(emp)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
              >
                編集
              </button>
              <button
                onClick={() => handleDelete(emp.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                削除
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
