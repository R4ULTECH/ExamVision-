import React, { useState, useRef } from 'react';
import { Exam, ScanResult } from '../types';
import { Button } from '../components/Button';
import { ChevronLeftIcon, CameraIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline';
import { analyzeAnswerSheet } from '../services/geminiService';

interface ScannerProps {
  exam: Exam;
  onBack: () => void;
  onScanComplete: (result: ScanResult) => void;
}

export const Scanner: React.FC<ScannerProps> = ({ exam, onBack, onScanComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("A imagem deve ser menor que 5MB.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64String = reader.result as string;
        // Remove data URL prefix (data:image/jpeg;base64,)
        const base64Data = base64String.split(',')[1];
        
        // Call AI Service
        const answers = await analyzeAnswerSheet(base64Data, exam.questions);
        
        // Calculate stats
        const correctCount = answers.filter(a => a.isCorrect).length;
        const score = (correctCount / exam.questions.length) * 10;

        const result: ScanResult = {
          id: crypto.randomUUID(),
          examId: exam.id,
          studentName: "Aluno não identificado", // In a real app, AI could read the name too
          score: parseFloat(score.toFixed(1)),
          totalQuestions: exam.questions.length,
          timestamp: new Date().toISOString(),
          answers: answers,
          imageUrl: base64String
        };

        onScanComplete(result);
      } catch (err) {
        console.error(err);
        setError("Não foi possível processar a imagem. Tente novamente com uma foto mais clara e alinhada.");
      } finally {
        setIsProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Corrigir: {exam.title}</h2>
          <p className="text-sm text-gray-500">Tire uma foto do gabarito ou envie um arquivo.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300 p-8 text-center hover:border-indigo-500 transition-colors">
        <input 
          type="file" 
          accept="image/*" 
          capture="environment" // Hints mobile browsers to use camera
          className="hidden" 
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center">
            {isProcessing ? (
               <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
            ) : (
              <CameraIcon className="w-10 h-10 text-indigo-600" />
            )}
          </div>
          
          <h3 className="text-lg font-medium text-gray-900">
            {isProcessing ? 'Analisando gabarito...' : 'Capturar Gabarito'}
          </h3>
          
          <p className="text-gray-500 max-w-sm mx-auto">
            Certifique-se de que a folha esteja bem iluminada e que todas as marcas estejam visíveis.
          </p>

          <div className="flex justify-center gap-4 mt-6">
            <Button 
              onClick={() => fileInputRef.current?.click()} 
              isLoading={isProcessing}
              className="w-full sm:w-auto"
            >
              <CameraIcon className="w-5 h-5 mr-2" />
              Tirar Foto
            </Button>
            
            {/* 
               Usually 'capture="environment"' forces camera on mobile. 
               To allow file picking from gallery, we might need a separate input without capture attribute.
               For this demo, we use the same input which usually prompts "Camera or Files" on Android/iOS.
            */}
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 flex items-start">
           <svg className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           {error}
        </div>
      )}

      {/* Instructions / Tips */}
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
        <h4 className="font-semibold text-blue-900 mb-2">Dicas para melhor precisão:</h4>
        <ul className="list-disc list-inside text-sm text-blue-800 space-y-1">
          <li>Mantenha o celular paralelo à folha (não incline muito).</li>
          <li>Evite sombras sobre as respostas.</li>
          <li>Use caneta preta ou azul escura para marcar as bolhas.</li>
          <li>Garanta que os números das questões estejam visíveis.</li>
        </ul>
      </div>
    </div>
  );
};
