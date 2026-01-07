import React, { useState } from 'react';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import AnalysisResult from './components/AnalysisResult';
import Disclaimer from './components/Disclaimer';
import { analyzeDiseaseImage } from './services/geminiService';
import { AnalysisState } from './types';
import { Stethoscope, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleImageSelected = async (file: File) => {
    setState({ isLoading: true, error: null, result: null });
    
    try {
      const analysis = await analyzeDiseaseImage(file);
      setState({ isLoading: false, error: null, result: analysis });
    } catch (error: any) {
      setState({ 
        isLoading: false, 
        error: error.message || "Something went wrong. Please try again.", 
        result: null 
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {!state.result && !state.isLoading && (
          <div className="text-center mb-10 mt-8">
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-4 text-blue-600">
              <Stethoscope className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              AI-Powered Disease Identification
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload a clear photo of a skin condition or visible symptom to get an instant AI analysis, potential diagnosis, and recommended actions.
            </p>
          </div>
        )}

        <ImageUpload 
          onImageSelected={handleImageSelected} 
          isLoading={state.isLoading} 
        />

        {state.error && (
          <div className="max-w-xl mx-auto mt-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl flex items-center justify-center text-center">
            <p>{state.error}</p>
          </div>
        )}

        {state.result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <AnalysisResult result={state.result} />
            <div className="mt-8 text-center">
              <button 
                onClick={() => setState({ isLoading: false, error: null, result: null })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-medium rounded-full hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Start New Analysis
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {!state.result && !state.isLoading && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16 px-4">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 text-indigo-600 font-bold">1</div>
               <h3 className="font-bold text-gray-900 mb-2">Upload Image</h3>
               <p className="text-sm text-gray-600">Take a clear photo or upload an existing image of the affected area.</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 text-indigo-600 font-bold">2</div>
               <h3 className="font-bold text-gray-900 mb-2">AI Analysis</h3>
               <p className="text-sm text-gray-600">Our advanced model analyzes visual patterns to identify potential conditions.</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
               <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-4 text-indigo-600 font-bold">3</div>
               <h3 className="font-bold text-gray-900 mb-2">Instant Results</h3>
               <p className="text-sm text-gray-600">Receive immediate information, confidence scores, and next steps.</p>
             </div>
           </div>
        )}
      </main>

      <Disclaimer />
    </div>
  );
};

export default App;