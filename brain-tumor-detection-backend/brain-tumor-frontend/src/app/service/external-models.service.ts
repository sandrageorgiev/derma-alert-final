import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  CreateSkinUrgentPredictionPageComponent
} from "../create-skin-urgent-prediction-page/create-skin-urgent-prediction-page.component";
import {List} from "postcss/lib/list";

export interface PredictResponse {
  urgentPrediction: string;
}

export interface MockApiResponse {
  aiTips: string;
  isUrgent: boolean;
  confidence: number;
  modelUsed: string;
}

export interface SkinAnalysisCreateRequest {
  patientEmail: string;
  patientEmbg: string;
  patientNotes: string;
  aiTips: string;
  isUrgent: boolean;
  confidence: number;
  modelUsed: string;
}

export interface DermaAlertUser{
  name: string;
  surname: string;
  role: string;
  email: string;
  embg: string;
}

export interface AiAnalysisResult{
  id: number;
  aiTips: string;
  isUrgent: boolean;
  confidence: number;
  modelUsed: string;
}
export interface DoctorAnalysisResult{
  id: number;
  analysisRequest: SkinAnalysis;
  doctor: DermaAlertUser;
  doctorDiagnosis: string;
}
export interface SkinAnalysis{
  id: number;
  submittedAt: Date;
  patient: DermaAlertUser;
  status: string;
  patientNotes: string;
  aiResult: AiAnalysisResult;
  doctorConsultations: DoctorAnalysisResult[];
}

@Injectable({
  providedIn: 'root'
})
export class ExternalModelsMockService {
  private baseUrl = 'http://localhost:8080'; // Adjust according to your backend URL

  constructor(private http: HttpClient) {}

  // Original predict method (if still needed)
  predict(formData: FormData): Observable<PredictResponse> {
    return this.http.post<PredictResponse>(`${this.baseUrl}/predict`, formData);
  }

  // NEW: Step 1 - Call mock API to analyze image
  analyzeMockImage(formData: FormData): Observable<MockApiResponse> {
    return this.http.post<MockApiResponse>(`${this.baseUrl}/mock-api/analyze-image`, formData);
  }

  // NEW: Step 2 - Create skin analysis with all data
  createSkinAnalysis(request: SkinAnalysisCreateRequest): Observable<any> {
    console.log(request.isUrgent)
    return this.http.post(`${this.baseUrl}/skin-analysis/create`, request);
  }

  getAllScansByDoctor(username: string): Observable<SkinAnalysis[]>{
    return this.http.get<SkinAnalysis[]>(`${this.baseUrl}/skin-analysis/scans/doctor/${username}`)
  }
}
