import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Skill } from '../types';

export const SkillManagement: React.FC = () => {
  const { lines, addSkill, updateSkill, deleteSkill } = useData();
  const [selectedLineId, setSelectedLineId] = useState<string>('');
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const selectedLine = lines.find((l) => l.id === selectedLineId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLineId) return;

    if (editingSkillId) {
      updateSkill(selectedLineId, editingSkillId, formData);
      setEditingSkillId(null);
    } else {
      addSkill(selectedLineId, formData);
      setIsAdding(false);
    }
    setFormData({ name: '', description: '' });
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkillId(skill.id);
    setFormData({ name: skill.name, description: skill.description });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setEditingSkillId(null);
    setIsAdding(false);
    setFormData({ name: '', description: '' });
  };

  const handleDelete = (skillId: string) => {
    if (confirm('このスキルを削除してもよろしいですか？関連する評価も削除されます。')) {
      deleteSkill(selectedLineId, skillId);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">ライン選択</label>
        <select
          value={selectedLineId}
          onChange={(e) => {
            setSelectedLineId(e.target.value);
            setIsAdding(false);
            setEditingSkillId(null);
          }}
          className="w-full px-3 py-2 border rounded"
        >
          <option value="">ラインを選択してください</option>
          {lines.map((line) => (
            <option key={line.id} value={line.id}>
              {line.name}
            </option>
          ))}
        </select>
      </div>

      {selectedLineId && (
        <>
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-lg font-bold">{selectedLine?.name} - スキル一覧</h3>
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
              <h4 className="font-bold mb-3">{editingSkillId ? 'スキル編集' : '新規スキル登録'}</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-semibold mb-1">スキル名</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                    placeholder="例: 機械セットアップ"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">説明</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                    rows={3}
                    placeholder="スキルの詳細説明を入力してください"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    {editingSkillId ? '更新' : '登録'}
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
            {selectedLine?.skills.map((skill) => (
              <div key={skill.id} className="p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div className="font-semibold">{skill.name}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(skill)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                    >
                      編集
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      削除
                    </button>
                  </div>
                </div>
                <div className="text-sm text-gray-600">{skill.description}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
