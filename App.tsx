import React, { useState, useEffect } from 'react';
import { AppRoute, Exam, ScanResult } from './types';
import { Dashboard } from './pages/Dashboard';
import { CreateExam } from './pages/CreateExam';
import { Scanner } from './pages/Scanner';
import { PaperAssets } from './pages/PaperAssets';
import { Button } from './components/Button';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.DASHBOARD);
  const [exams, setExams] = useState<Exam[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [showDevTools, setShowDevTools] = useState(false);

  // Load from local storage and check for dev mode
  useEffect(() => {
    const savedExams = localStorage.getItem('examvision_exams');
    if (savedExams) {
      setExams(JSON.parse(savedExams));
    }

    // Check URL for ?dev=true to enable developer tools (Paper Assets)
    const params = new URLSearchParams(window.location.search);
    if (params.get('dev') === 'true') {
      setShowDevTools(true);
    }
  }, []);

  const handleSaveExam = (exam: Exam) => {
    const updatedExams = [exam, ...exams];
    setExams(updatedExams);
    localStorage.setItem('examvision_exams', JSON.stringify(updatedExams));
    setCurrentRoute(AppRoute.DASHBOARD);
  };

  const handleDeleteExam = (examId: string) => {
    if (confirm('Tem certeza que deseja excluir esta prova?')) {
      const updatedExams = exams.filter(e => e.id !== examId);
      setExams(updatedExams);
      localStorage.setItem('examvision_exams', JSON.stringify(updatedExams));
    }
  };

  const handleScanClick = (examId: string) => {
    setSelectedExamId(examId);
    setCurrentRoute(AppRoute.SCANNER);
  };

  const handleScanComplete = (result: ScanResult) => {
    setLastResult(result);
    setCurrentRoute(AppRoute.RESULT);
  };

  const handleGoHome = () => {
    setLastResult(null);
    setSelectedExamId(null);
    setCurrentRoute(AppRoute.DASHBOARD);
  };

  const renderContent = () => {
    switch (currentRoute) {
      case AppRoute.DASHBOARD:
        return (
          <>
            <Dashboard 
              exams={exams} 
              onCreateClick={() => setCurrentRoute(AppRoute.CREATE_EXAM)} 
              onScanClick={handleScanClick}
              onDeleteClick={handleDeleteExam}
            />
            {showDevTools && (
              <div className="mt-12 pt-6 border-t border-gray-200 text-center bg-yellow-50 p-4 rounded-lg border-yellow-200">
                <p className="text-sm text-yellow-800 font-bold mb-2">modo de desenvolvedor ativado</p>
                <button 
                  onClick={() => setCurrentRoute(AppRoute.PAPER_ASSETS)}
                  className="text-indigo-600 hover:text-indigo-800 text-sm font-medium underline"
                >
                  Abrir Gerador de Figuras (Paper Kit)
                </button>
                <p className="text-xs text-yellow-600 mt-2">Para esconder isso, remova ?dev=true da URL</p>
              </div>
            )}
          </>
        );
      
      case AppRoute.CREATE_EXAM:
        return (
          <CreateExam 
            onSave={handleSaveExam} 
            onCancel={() => setCurrentRoute(AppRoute.DASHBOARD)} 
          />
        );

      case AppRoute.SCANNER:
        const examToScan = exams.find(e => e.id === selectedExamId);
        if (!examToScan) return <div>Erro: Prova não encontrada.</div>;
        return (
          <Scanner 
            exam={examToScan} 
            onBack={() => setCurrentRoute(AppRoute.DASHBOARD)} 
            onScanComplete={handleScanComplete} 
          />
        );

      case AppRoute.PAPER_ASSETS:
        return (
          <PaperAssets onBack={handleGoHome} />
        );

      case AppRoute.RESULT:
        if (!lastResult || !selectedExamId) return <div>Sem resultados.</div>;
        const resultExam = exams.find(e => e.id === selectedExamId);
        if (!resultExam) return null;

        return (
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Resultado da Correção</h2>
              <Button onClick={() => setCurrentRoute(AppRoute.SCANNER)} variant="secondary">
                Corrigir Outra
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Score Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center md:col-span-1">
                 <div className="relative inline-flex items-center justify-center">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="56" stroke="#f3f4f6" strokeWidth="12" fill="none" />
                      <circle 
                        cx="64" cy="64" r="56" 
                        stroke={lastResult.score >= 6 ? '#10b981' : '#ef4444'} 
                        strokeWidth="12" 
                        fill="none" 
                        strokeDasharray={351.86} 
                        strokeDashoffset={351.86 - (351.86 * lastResult.score) / 10}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute text-4xl font-bold text-gray-800">{lastResult.score}</span>
                 </div>
                 <h3 className="text-lg font-medium mt-4 text-gray-900">Nota Final</h3>
                 <p className="text-sm text-gray-500">
                   Acertos: {lastResult.answers.filter(a => a.isCorrect).length} de {lastResult.totalQuestions}
                 </p>
              </div>

              {/* Details List */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden md:col-span-2">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                  <h3 className="font-semibold text-gray-700">Detalhe das Questões</h3>
                </div>
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Questão</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marcado</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gabarito</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {lastResult.answers.map((answer, idx) => {
                        const correct = resultExam.questions.find(q => q.id === answer.questionId)?.correctOption;
                        return (
                          <tr key={idx} className={answer.isCorrect ? 'bg-green-50/50' : 'bg-red-50/50'}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              #{answer.questionId}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-bold">
                              {answer.markedOption || <span className="text-gray-400 italic">Em branco</span>}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {correct}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {answer.isCorrect ? (
                                <span className="flex items-center text-green-600 text-sm font-medium">
                                  <CheckCircleIcon className="w-5 h-5 mr-1" /> Correto
                                </span>
                              ) : (
                                <span className="flex items-center text-red-600 text-sm font-medium">
                                  <XCircleIcon className="w-5 h-5 mr-1" /> Errado
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-8">
               <h3 className="text-lg font-medium text-gray-900 mb-2">Imagem Analisada</h3>
               <div className="bg-gray-900 rounded-lg overflow-hidden p-2">
                 <img src={lastResult.imageUrl} alt="Scan" className="w-full h-auto max-h-[500px] object-contain opacity-90" />
               </div>
            </div>

            <div className="mt-8 flex justify-end">
              <Button onClick={handleGoHome}>Voltar ao Início</Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={handleGoHome}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-2">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">ExamVision</span>
            </div>
            
            {!process.env.API_KEY ? (
               <div className="flex items-center text-red-600 text-sm font-medium bg-red-50 px-3 py-1 rounded-md">
                 ⚠️ API KEY Missing
               </div>
            ) : null}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;