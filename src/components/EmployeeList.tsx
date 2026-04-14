import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { calculateTotalStars, calculateLineStars, getStarDisplay } from '../utils/calculations';
import { Employee } from '../types';

interface EmployeeListProps {
  onSelectEmployee: (employee: Employee) => void;
}

type SortField = 'name' | 'total' | string;
type SortOrder = 'asc' | 'desc';

export const EmployeeList: React.FC<EmployeeListProps> = ({ onSelectEmployee }) => {
  const { employees, lines } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [sortField, setSortField] = useState<SortField>('total');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const departments = useMemo(() => {
    return Array.from(new Set(employees.map((e) => e.department)));
  }, [employees]);

  const filteredAndSortedEmployees = useMemo(() => {
    let filtered = employees.filter((emp) => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = !departmentFilter || emp.department === departmentFilter;
      return matchesSearch && matchesDept;
    });

    filtered.sort((a, b) => {
      let aValue: number | string;
      let bValue: number | string;

      if (sortField === 'name') {
        aValue = a.name;
        bValue = b.name;
      } else if (sortField === 'total') {
        aValue = calculateTotalStars(a);
        bValue = calculateTotalStars(b);
      } else {
        aValue = calculateLineStars(a, sortField);
        bValue = calculateLineStars(b, sortField);
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }

      return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
    });

    return filtered;
  }, [employees, searchTerm, departmentFilter, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="p-4">
      <div className="mb-4 space-y-2">
        <input
          type="text"
          placeholder="名前で検索..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg"
        />
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg"
        >
          <option value="">全部署</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-2 text-left cursor-pointer" onClick={() => handleSort('name')}>
                名前 {sortField === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-2 py-2 text-left">部署</th>
              <th className="px-2 py-2 text-right cursor-pointer" onClick={() => handleSort('total')}>
                合計★ {sortField === 'total' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              {lines.map((line) => (
                <th
                  key={line.id}
                  className="px-2 py-2 text-right cursor-pointer"
                  onClick={() => handleSort(line.id)}
                >
                  {line.name}★ {sortField === line.id && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedEmployees.map((emp) => (
              <tr
                key={emp.id}
                onClick={() => onSelectEmployee(emp)}
                className="border-b hover:bg-blue-50 cursor-pointer"
              >
                <td className="px-2 py-3">{emp.name}</td>
                <td className="px-2 py-3">{emp.department}</td>
                <td className="px-2 py-3 text-right font-semibold">
                  {getStarDisplay(calculateTotalStars(emp))}
                </td>
                {lines.map((line) => (
                  <td key={line.id} className="px-2 py-3 text-right">
                    {getStarDisplay(calculateLineStars(emp, line.id))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        表示: {filteredAndSortedEmployees.length} / {employees.length} 人
      </div>
    </div>
  );
};
