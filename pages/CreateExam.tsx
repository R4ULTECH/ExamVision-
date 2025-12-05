import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Question, Exam } from '../types';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';

interface CreateExamProps {
  onSave: (exam: Exam) => void;
  onCancel: () => void;
}

export const CreateExam: React.FC<CreateExamProps> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [numQuestions, setNumQuestions] = useState(10);
  const [questions, setQuestions] = useState<Question[]>(
    Array.from({ length: 10 }, (_, i) => ({ id: i + 1, correctOption: 'A' }))
  );

  const handleNumQuestionsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = Math.min(50, Math.max(1, parseInt(e.target.value) || 1));
    setNumQuestions(num);
    
    // Adjust questions array preserving existing answers where possible
    setQuestions(prev => {
      if (num > prev.length) {
        return [
          ...prev,
          ...Array.from({ length: num - prev.length }, (_, i) => ({ 
            id: prev.length + i + 1, 
            correctOption: 'A' 
          }))
        ];
      } else {
        return prev.slice(0, num);
      }
    });
  };

  const handleOptionChange = (questionId: number, option: string) => {
    setQuestions(questions.map(q => 
      q.id === questionId ? { ...q, correctOption: option } : q
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newExam: Exam = {
      id: crypto.randomUUID(),
      title,
      createdAt: new Date().toISOString(),
      questions
    };
    onSave(newExam);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex items-center gap-4">
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeftIcon className="w-5 h-5 text-gray-500" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Novo Gabarito</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nome da Prova / Disciplina
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            placeholder="Ex: Matemática 1º Ano - 1º Bimestre"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Quantidade de Questões
          </label>
          <input
            type="number"
            min="1"
            max="50"
            value={numQuestions}
            onChange={handleNumQuestionsChange}
            className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Gabarito Oficial</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {questions.map((q) => (
              <div key={q.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="w-8 h-8 flex items-center justify-center bg-indigo-100 text-indigo-700 font-bold rounded-full text-sm">
                  {q.id}
                </span>
                <select
                  value={q.correctOption}
                  onChange={(e) => handleOptionChange(q.id, e.target.value)}
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-1.5"
                >
                  {['A', 'B', 'C', 'D', 'E'].map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" disabled={!title.trim()}>
            Salvar Gabarito
          </Button>
        </div>
      </form>
    </div>
  );
};
