import React, { useState } from 'react';
import { ChevronLeftIcon, ArrowDownIcon, ArrowRightIcon, CameraIcon, CheckCircleIcon, TrashIcon, PlusIcon, QrCodeIcon, DocumentCheckIcon } from '@heroicons/react/24/outline';

interface PaperAssetsProps {
  onBack: () => void;
}

export const PaperAssets: React.FC<PaperAssetsProps> = ({ onBack }) => {
  const [qrLink, setQrLink] = useState('https://github.com/raul-santos/exam-vision-demo');

  const codeSnippet = `async function analyzeAnswerSheet(image) {
  // 1. Definição do Prompt de Sistema (Role-Play)
  const prompt = \`
    You are an Optical Mark Recognition (OMR) expert.
    Analyze the exam sheet. Locate questions 1 to 10.
    Identify filled bubbles (A-E). Return JSON.
  \`;

  // 2. Envio para Modelo Multimodal (Gemini 2.5)
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ image: image }, { text: prompt }],
    config: { responseMimeType: "application/json" }
  });

  // 3. Processamento Estruturado
  return JSON.parse(response.text);
}`;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <div className="flex items-center gap-4 mb-8 no-print">
        <button onClick={onBack} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
          <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recursos para o Pôster (Kit Completo)</h1>
          <p className="text-gray-500">Abaixo estão as imagens exatas que você precisa. Tire print de cada quadro.</p>
        </div>
      </div>

      {/* --- SEÇÃO ESPECIAL: KIT DO PÔSTER --- */}
      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-xl p-8 space-y-12">
        <h2 className="text-2xl font-black text-indigo-900 text-center uppercase tracking-widest border-b-2 border-indigo-200 pb-4 mb-8">
          Área de Recorte para o Banner
        </h2>

        {/* 1. LOGO */}
        <div className="flex flex-col items-center">
            <span className="text-sm font-bold text-indigo-400 uppercase mb-2">1. Logo do Projeto (Para o Cabeçalho/Introdução)</span>
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200 flex items-center gap-6">
                <div className="bg-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transform -rotate-3">
                    <DocumentCheckIcon className="w-12 h-12 text-white" />
                </div>
                <div>
                    <h1 className="text-6xl font-extrabold text-gray-900 tracking-tight">Exam<span className="text-indigo-600">Vision</span></h1>
                    <p className="text-lg text-gray-500 font-medium tracking-wide">Correção Inteligente via IA</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* 2. IMAGEM ESQUERDA (FLUXOGRAMA) */}
            <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-indigo-400 uppercase mb-2">2. Imagem Esquerda (Abaixo do Objetivo)</span>
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md w-full">
                    <h3 className="text-center font-bold text-gray-700 mb-4">Metodologia: Fluxo de Dados</h3>
                    <div className="flex flex-col gap-4 items-center">
                         {/* Passos Simplificados para o Poster */}
                         <div className="w-full bg-blue-50 border border-blue-200 p-3 rounded-lg flex items-center gap-3">
                            <CameraIcon className="w-6 h-6 text-blue-600" />
                            <span className="font-semibold text-blue-900">1. Captura & Compressão</span>
                         </div>
                         <ArrowDownIcon className="w-5 h-5 text-gray-400" />
                         <div className="w-full bg-purple-50 border border-purple-200 p-3 rounded-lg flex items-center gap-3">
                            <span className="w-6 h-6 flex items-center justify-center font-bold text-purple-600 text-lg">AI</span>
                            <span className="font-semibold text-purple-900">2. Análise Multimodal (Gemini)</span>
                         </div>
                         <ArrowDownIcon className="w-5 h-5 text-gray-400" />
                         <div className="w-full bg-green-50 border border-green-200 p-3 rounded-lg flex items-center gap-3">
                            <CheckCircleIcon className="w-6 h-6 text-green-600" />
                            <span className="font-semibold text-green-900">3. Correção & Relatório</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* 3. IMAGEM DIREITA (SCANNER) */}
            <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-indigo-400 uppercase mb-2">3. Imagem Direita (Abaixo do Objetivo)</span>
                <div className="bg-white p-2 rounded-xl border border-gray-300 shadow-xl w-64">
                    {/* Mockup Celular Simplificado */}
                    <div className="bg-gray-50 border border-gray-100 rounded-lg overflow-hidden h-64 relative flex flex-col items-center justify-center text-center p-4">
                        <div className="absolute top-0 w-full h-1 bg-indigo-500"></div>
                        <CameraIcon className="w-12 h-12 text-indigo-600 mb-2" />
                        <h4 className="font-bold text-gray-800 text-sm">Escanear Gabarito</h4>
                        <div className="mt-4 w-3/4 h-24 border-2 border-dashed border-indigo-300 rounded bg-white/50 flex items-center justify-center">
                            <span className="text-[10px] text-indigo-400">Preview Câmera</span>
                        </div>
                        <button className="mt-4 bg-indigo-600 text-white text-[10px] py-1 px-3 rounded-full">
                            Processar Imagem
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* 4. IMAGEM RESULTADOS */}
        <div className="flex flex-col items-center border-t border-indigo-200 pt-8">
             <span className="text-sm font-bold text-indigo-400 uppercase mb-2">4. Imagem Lateral (Ao lado dos Resultados)</span>
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md flex gap-8 items-center">
                 <div className="flex flex-col items-center">
                      <div className="w-32 h-32 rounded-full border-8 border-green-500 flex items-center justify-center relative">
                         <span className="text-4xl font-black text-gray-800">10.0</span>
                         <div className="absolute -bottom-2 bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                            100% Acerto
                         </div>
                      </div>
                 </div>
                 <div className="hidden sm:block">
                     <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircleIcon className="w-5 h-5 text-green-500" />
                            <span>Leitura Instantânea</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircleIcon className="w-5 h-5 text-green-500" />
                            <span>Análise Semântica</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircleIcon className="w-5 h-5 text-green-500" />
                            <span>Feedback Visual</span>
                        </div>
                     </div>
                 </div>
             </div>
        </div>

      </div>

      {/* QR CODE SECTION */}
      <section className="bg-indigo-900 p-8 rounded-xl shadow-lg border border-indigo-700 text-white flex flex-col md:flex-row items-center justify-between gap-8 no-print">
         <div className="max-w-md space-y-4">
            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
               <QrCodeIcon className="w-6 h-6 text-indigo-300" />
               Acesse o Projeto
            </h2>
            <p className="text-indigo-200 text-sm">
               Cole abaixo o link real onde você hospedou o projeto (Vercel/Netlify) ou o link do seu vídeo no YouTube. O QR Code atualizará automaticamente.
            </p>
            <div>
               <label className="text-xs text-indigo-300 uppercase font-bold">Link de Destino:</label>
               <input 
                  type="text" 
                  value={qrLink} 
                  onChange={(e) => setQrLink(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-indigo-800 border border-indigo-600 rounded text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Ex: https://exam-vision.vercel.app"
               />
            </div>
         </div>
         <div className="bg-white p-4 rounded-lg shadow-lg flex flex-col items-center">
            <img 
               src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrLink)}`} 
               alt="QR Code do Projeto" 
               className="w-32 h-32"
            />
            <span className="text-xs text-gray-500 mt-2 font-mono text-center max-w-[150px] truncate">{qrLink}</span>
         </div>
      </section>

      {/* OUTROS RECURSOS (Mantidos caso precise) */}
      <div className="opacity-50 pointer-events-none filter grayscale">
         <h3 className="text-center text-gray-400 mt-12 mb-4">Recursos Antigos (Ignorar)</h3>
         {/* FIGURA 1 ORIGINAL */}
         <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 mb-8">
            <h2 className="text-lg font-bold text-indigo-900 mb-6 uppercase tracking-wide border-b pb-2">
            Figura 1 Original (Detalhada)
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-8 px-4 bg-gray-50 rounded-lg">
               <div className="flex flex-col items-center">
                  <div className="w-32 h-20 bg-white border-2 border-indigo-600 rounded-lg flex items-center justify-center text-center shadow-md z-10">
                  <span className="font-semibold text-gray-800">Câmera<br/>(Frontend)</span>
                  </div>
               </div>
               <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden md:block" />
               <div className="flex flex-col items-center">
                  <div className="w-32 h-20 bg-purple-600 text-white rounded-lg flex items-center justify-center text-center shadow-md z-10 ring-4 ring-purple-100">
                  <span className="font-bold">Gemini API<br/>(IA Vision)</span>
                  </div>
               </div>
               <ArrowRightIcon className="w-6 h-6 text-gray-400 hidden md:block" />
               <div className="flex flex-col items-center">
                  <div className="w-32 h-20 bg-white border-2 border-gray-600 rounded-lg flex items-center justify-center text-center shadow-md z-10">
                  <span className="font-semibold text-gray-800">Resultado<br/>(UI)</span>
                  </div>
               </div>
            </div>
         </section>
      </div>

    </div>
  );
};