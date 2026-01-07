import React from 'react';
import { AlertTriangle, CheckCircle2, Info, FileText, Activity } from 'lucide-react';
import { DiseaseAnalysis } from '../types';

interface AnalysisResultProps {
  result: DiseaseAnalysis;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  if (!result.isMedicalCondition) {
    return (
      <div className="w-full max-w-3xl mx-auto mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-200 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-amber-100 p-3 rounded-full shrink-0">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-amber-800 mb-2">Condition Not Detected</h3>
            <p className="text-amber-700">
              {result.description || "The uploaded image does not appear to contain a recognizable skin condition or medical anomaly based on our analysis. It might be a picture of a healthy object, or the image quality is insufficient."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const getConfidenceColor = (conf: string) => {
    const num = parseInt(conf.replace(/[^0-9]/g, ''));
    if (isNaN(num)) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (num > 80) return 'text-green-600 bg-green-50 border-green-200';
    if (num > 50) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 space-y-6">
      {/* Main Diagnosis Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Identified Condition</p>
              <h2 className="text-3xl font-bold">{result.diseaseName}</h2>
            </div>
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-bold ${getConfidenceColor(result.confidence)} bg-white/90 backdrop-blur-sm shadow-sm`}>
              <Activity className="w-4 h-4" />
              <span>{result.confidence} Confidence</span>
            </div>
          </div>
        </div>
        
        <div className="p-6 md:p-8">
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-600" />
              Overview
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {result.description}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 p-6 rounded-xl border border-red-100">
              <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Common Symptoms
              </h3>
              <ul className="space-y-3">
                {result.symptoms.map((symptom, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-red-700">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-red-400 rounded-full shrink-0"></span>
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Suggested Actions
              </h3>
              <ul className="space-y-3">
                {result.treatments.map((treatment, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-green-700">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-green-400 rounded-full shrink-0"></span>
                    <span>{treatment}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Medical Disclaimer Card */}
      <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 flex gap-3 items-start">
        <FileText className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold text-amber-800 text-sm mb-1">Medical Disclaimer</h4>
          <p className="text-sm text-amber-700 leading-relaxed">
            {result.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;