export interface DiseaseAnalysis {
  diseaseName: string;
  confidence: string;
  description: string;
  symptoms: string[];
  treatments: string[];
  isMedicalCondition: boolean;
  disclaimer: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: DiseaseAnalysis | null;
}
