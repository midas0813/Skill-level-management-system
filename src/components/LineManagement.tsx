import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Line } from '../types';

export const LineManagement: React.FC = () => {
  const { lines, addLine, updateLine, deleteLine } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateLine(editingId, formData);
      setEditingId(null);
    } else {
      addLine({ ...formData, skills: [] });
      setIsAdding(false);
    }
    setFormData({ name: '' });
  };

  const handleEdit = (line: Line) => {
    setEditingId(line.id);
    setFormData({ name: line.name });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({ name: '' });
  };

  const handleDelete = (id: string) => {
    if (confirm('このラインを削除してもよろしいですか？関連するスキル評価も削除されます。')) {
      deleteLine(id);
    }
  };

  return (
    <div>
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-bold">ライン一覧</h3>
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
          <h4 className="font-bold mb-3">{editingId ? 'ライン編集' : '新規ライン登録'}</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-semibold mb-1">ライン名</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ name: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                placeholder="例: 組立ライン、検査ライン"
                required
              />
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
        {lines.map((line) => (
          <div key={line.id} className="p-3 border rounded-lg flex justify-between items-center hover:bg-gray-50">
            <div>
              <div className="font-semibold">{line.name}</div>
              <div className="text-sm text-gray-600">
                スキル数: {line.skills.length}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(line)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
              >
                編集
              </button>
              <button
                onClick={() => handleDelete(line.id)}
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
