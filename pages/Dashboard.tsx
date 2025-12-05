import React from 'react';
import { Exam } from '../types';
import { Button } from '../components/Button';
import { PlusIcon, ClipboardDocumentListIcon, TrashIcon } from '@heroicons/react/24/outline';

interface DashboardProps {
  exams: Exam[];
  onCreateClick: () => void;
  onScanClick: (examId: string) => void;
  onDeleteClick: (examId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ exams, onCreateClick, onScanClick, onDeleteClick }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ExamVision</h1>
          <p className="text-gray-500 mt-1">Gerencie suas provas e correções</p>
        </div>
        <Button onClick={onCreateClick}>
          <PlusIcon className="w-5 h-5 mr-2" />
          Nova Prova
        </Button>
      </div>

      {exams.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-200">
          <div className="mx-auto w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
            <ClipboardDocumentListIcon className="w-8 h-8 text-indigo-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900">Nenhuma prova cadastrada</h3>
          <p className="text-gray-500 mt-2 mb-6">Crie um gabarito para começar a corrigir provas.</p>
          <Button onClick={onCreateClick} variant="secondary">Criar Gabarito</Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-900 truncate pr-4">{exam.title}</h3>
                  <button 
                    onClick={() => onDeleteClick(exam.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Criada em: {new Date(exam.createdAt).toLocaleDateString('pt-BR')}
                </p>
                <div className="mt-4 flex items-center text-sm text-gray-600">
                  <span className="bg-gray-100 px-2 py-1 rounded text-xs font-medium mr-2">
                    {exam.questions.length} Questões
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Button 
                  onClick={() => onScanClick(exam.id)} 
                  variant="secondary" 
                  className="w-full"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Corrigir Provas
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
