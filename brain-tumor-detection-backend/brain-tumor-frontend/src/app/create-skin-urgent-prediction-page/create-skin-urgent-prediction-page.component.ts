import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule} from '@angular/forms';
import {
  LucideAngularModule, Brain, Upload, FileText, Download,
  Stethoscope, User, Zap, CircleCheckBig, ArrowRight, Menu, X, Eye, Edit, ChevronLeft, ChevronRight, AlertTriangle, Info
} from 'lucide-angular';
import {Router, RouterLink} from "@angular/router";
import {SessionStorageService} from "../service/session-storage.service";
import {Result, ResultService} from "../service/result.service";
import {ExternalModelsMockService, SkinAnalysis} from "../service/external-models.service";

export interface UploadData {
  file: File;
  patientEmail: string;
  patientEmbg: string;
  patientNotes: string;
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

@Component({
  selector: 'app-create-report-page',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink, ReactiveFormsModule, FormsModule],
  templateUrl: './create-skin-urgent-prediction-page.component.html',
})
export class CreateSkinUrgentPredictionPageComponent implements OnInit {
  session = inject(SessionStorageService);
  router = inject(Router);
  resultService = inject(ResultService);
  externalMockService = inject(ExternalModelsMockService);
  private fb = inject(FormBuilder);

  results: SkinAnalysis[] = [];
  loading: boolean = false;
  uploading: boolean = false;
  selectedFile: File | null = null;
  mockApiResponse: MockApiResponse | null = null;
  saving: boolean = false;
  isUrgent: boolean = false;
  sendingToDoctor: boolean = false;
  gettingAITips: boolean = false;
  aiTips: string | null = null;

  // Form for upload - now includes patient information fields
  uploadForm: FormGroup = this.fb.group({
    patientEmail: ['', [Validators.required, Validators.email]],
    patientEmbg: ['', Validators.required],
    patientNotes: ['', Validators.required]
  });

  saveForm: FormGroup = this.fb.group({
    embg: ['', Validators.required],
    notes: ['', Validators.required]
  });

  // Mobile menu toggle
  isMenuOpen = false;

  // Active feature for highlights
  activeFeature = 0;

  // Icon references
  icons = {
    Brain, Upload, FileText, Download, Stethoscope, User, Zap,
    CircleCheckBig, ArrowRight, Menu, X, Eye, Edit, ChevronLeft, ChevronRight, AlertTriangle, Info
  };

  // Features list
  features = [
    {
      icon: Brain,
      title: 'AI-Powered Diagnosis',
      description: 'Upload skin images and get instant AI analysis for condition detection with high accuracy'
    },
    {
      icon: FileText,
      title: 'Doctor Commentary',
      description: 'Add professional insights and detailed comments to enhance patient care'
    },
    {
      icon: Download,
      title: 'Medical History',
      description: 'Patients can access and download their complete medical history in PDF format'
    }
  ];

  // Toggle mobile menu
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Set active feature
  setActiveFeature(index: number) {
    this.activeFeature = index;
  }

  // Auto-rotate features every 4s
  constructor() {
    setInterval(() => {
      this.activeFeature = (this.activeFeature + 1) % this.features.length;
    }, 4000);
  }

  // File selection handler
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, JPG, PNG)');
        return;
      }

      // Validate file size (10MB limit)
      const maxSize = 10 * 1024 * 1024; // 10MB in bytes
      if (file.size > maxSize) {
        alert('File size must be less than 10MB');
        return;
      }

      this.selectedFile = file;
    }
  }

  // Remove selected file
  removeFile() {
    this.selectedFile = null;
    // Reset file input
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  // Form submission handler
  onSubmit() {
    if (this.uploadForm.valid && this.selectedFile) {
      const uploadData: UploadData = {
        file: this.selectedFile,
        patientEmail: this.uploadForm.get('patientEmail')?.value,
        patientEmbg: this.uploadForm.get('patientEmbg')?.value,
        patientNotes: this.uploadForm.get('patientNotes')?.value
      };

      this.uploadAndAnalyze(uploadData);
    }
  }

  // Function to send data to service - TWO STEP PROCESS
  uploadAndAnalyze(data: UploadData) {
    this.uploading = true;

    // STEP 1: Send image to mock API
    const mockFormData = new FormData();
    mockFormData.append('image', data.file);

    this.externalMockService.analyzeMockImage(mockFormData!).subscribe({
      next: (mockResponse: MockApiResponse) => {
        console.log('Mock API Response:', mockResponse);
        this.mockApiResponse = mockResponse;

        // Set urgency and AI tips from mock response
        this.isUrgent = mockResponse.isUrgent;
        this.aiTips = mockResponse.aiTips;

        // STEP 2: Send to create endpoint with all data
        const createRequest: SkinAnalysisCreateRequest = {
          patientEmail: data.patientEmail,
          patientEmbg: data.patientEmbg,
          patientNotes: data.patientNotes,
          aiTips: mockResponse.aiTips,
          isUrgent: mockResponse.isUrgent,
          confidence: mockResponse.confidence,
          modelUsed: mockResponse.modelUsed
        };

        this.createSkinAnalysis(createRequest);
      },
      error: (error) => {
        console.error('Error calling mock API:', error);
        this.uploading = false;
        alert('Error analyzing image. Please try again.');
      }
    });
  }

  // Step 2: Create skin analysis with all data
  createSkinAnalysis(request: SkinAnalysisCreateRequest) {
    this.externalMockService.createSkinAnalysis(request).subscribe({
      next: (response) => {
        console.log('Skin analysis created successfully:', response);
        this.uploading = false;

        // Reset form and file
        this.uploadForm.reset();
        this.selectedFile = null;
        this.removeFile();

        // Refresh results
        this.loadResults();

        // Show success message
        alert('Skin analysis completed and saved successfully!');
      },
      error: (error) => {
        console.error('Error creating skin analysis:', error);
        this.uploading = false;
        alert('Error saving analysis. Please try again.');
      }
    });
  }

  // Send case to doctor (for urgent cases)
  sendToDoctor() {
    if (!this.mockApiResponse) {
      alert('No analysis data available');
      return;
    }

    this.sendingToDoctor = true;

    const createRequest: SkinAnalysisCreateRequest = {
      patientEmail: this.uploadForm.get('patientEmail')?.value,
      patientEmbg: this.uploadForm.get('patientEmbg')?.value,
      patientNotes: this.uploadForm.get('patientNotes')?.value,
      aiTips: this.mockApiResponse.aiTips,
      isUrgent: this.mockApiResponse.isUrgent,
      confidence: this.mockApiResponse.confidence,
      modelUsed: this.mockApiResponse.modelUsed
    };

    this.externalMockService.createSkinAnalysis(createRequest).subscribe({
      next: (response) => {
        console.log('Case sent to doctor:', response);
        this.sendingToDoctor = false;
        alert('Case has been sent to a doctor for review. They will contact you shortly.');
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error sending to doctor:', error);
        this.sendingToDoctor = false;
        alert('Error sending case to doctor. Please try again.');
      }
    });
  }

  // Get AI tips for non-urgent conditions (shows existing tips)
  getAITips() {
    // if (!this.mockApiResponse) {
    //   alert('No analysis data available');
    //   return;
    // }
    //
    this.gettingAITips = true;
    //
    // // Show the AI tips that were received from the mock API
    // setTimeout(() => {
      this.aiTips = this.mockApiResponse!.aiTips;
      this.gettingAITips = false;
    this.router.navigate(['./get-ai-tips']);
    // }, 500); // Small delay for better UX
  }

  // Load results
  loadResults() {
    if (this.session.getUsername()) {
      this.loading = true;
      this.resultService.getDoctorResults(this.session.getUsername()!!).subscribe({
        next: results => {
          this.results = results;
          this.loading = false;
        },
        error: error => {
          console.error('Error loading results:', error);
          this.loading = false;
        }
      });
    }
  }

  ngOnInit(): void {
    if (this.session.getRole() != 'DOCTOR') {
      // this.router.navigate(['./']);
    } else {
      this.loadResults();
    }
  }

  logout() {
    this.session.clear();
    this.router.navigate(['/']);
  }

  // Protected readonly properties for template
  protected readonly Zap = Zap;
  protected readonly ArrowRight = ArrowRight;
  protected readonly Brain = Brain;
  protected readonly X = X;
  protected readonly Menu = Menu;
  protected readonly Download = Download;
  protected readonly FileText = FileText;
  protected readonly Upload = Upload;
  protected readonly Eye = Eye;
  protected readonly CircleCheckBig = CircleCheckBig;
  protected readonly AlertTriangle = AlertTriangle;
  protected readonly Stethoscope = Stethoscope;
  protected readonly Info = Info;

  decision: 'accept' | 'reject' = 'reject';
  isRejected = false;

  onReject() {
    this.isRejected = !this.isRejected;
  }
}
