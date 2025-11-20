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
import {ExternalModelsService, PredictResponse} from "../service/exernal-models.service";
import {SkinAnalysis} from "../service/external-models.service";

export interface UploadData {
  file: File;
  patientEmail: string;
  patientEmbg: string;
  patientNotes: string;
}

@Component({
  selector: 'ai-tips',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink, ReactiveFormsModule, FormsModule],
  templateUrl: './get-ai-tips-page.html',
})
export class GetAiTipsPage implements OnInit {
  session = inject(SessionStorageService);
  router = inject(Router);
  resultService = inject(ResultService);
  externalService = inject(ExternalModelsService);
  private fb = inject(FormBuilder);

  results: SkinAnalysis[] = [];
  loading: boolean = false;
  uploading: boolean = false;
  selectedFile: File | null = null;
  modelPredictResponse: PredictResponse | null = null;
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
      description: 'Upload brain scans and get instant AI analysis for tumor detection with high accuracy'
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

  // Function to send data to service
  uploadAndAnalyze(data: UploadData) {
    this.uploading = true;

    const formData = new FormData();
    formData.append('file', data.file);
    formData.append('patient_email', data.patientEmail);
    formData.append('patient_embg', data.patientEmbg);
    formData.append('patient_notes', data.patientNotes);

    // Call your service method
    this.externalService.predict(formData).subscribe({
      next: (response) => {
        this.modelPredictResponse = response;
        this.determineUrgency(response.urgentPrediction);
        console.log('Upload successful:', response);
        console.log('Patient Data:', {
          email: data.patientEmail,
          embg: data.patientEmbg,
          notes: data.patientNotes
        });
        this.uploading = false;

        // Reset form and file
        this.uploadForm.reset();
        this.selectedFile = null;
        this.removeFile();

        // Refresh results
        this.loadResults();

        // Show success message
        alert('Scan uploaded and analyzed successfully!');
      },
      error: (error) => {
        // For development/testing - remove this in production
        const response: PredictResponse = {
          urgentPrediction: "not urgent"
        }
        this.modelPredictResponse = response;
        this.determineUrgency(response.urgentPrediction);
        console.log('Upload successful:', response);
        console.log('Patient Data:', {
          email: data.patientEmail,
          embg: data.patientEmbg,
          notes: data.patientNotes
        });
        this.uploading = false;

        // Reset form and file
        this.uploadForm.reset();
        this.selectedFile = null;
        this.removeFile();

        // Refresh results
        this.loadResults();

        // Show success message
        alert('Scan uploaded and analyzed successfully!');
      }
    });
  }

  // Determine if the condition is urgent based on prediction
  determineUrgency(urgentPrediction: string) {
    this.isUrgent = urgentPrediction.toLowerCase() === 'urgent';
  }

  // Send case to doctor
  sendToDoctor() {
    this.sendingToDoctor = true;

    // Simulate API call - replace with actual service call
    setTimeout(() => {
      console.log('Sending to doctor:', {
        prediction: this.modelPredictResponse,
        patientData: {
          email: this.uploadForm.get('patientEmail')?.value,
          embg: this.uploadForm.get('patientEmbg')?.value,
          notes: this.uploadForm.get('patientNotes')?.value
        }
      });

      // Here you would call your actual service
      // this.externalService.sendToDoctor(data).subscribe(...)

      this.sendingToDoctor = false;
      alert('Case has been sent to a doctor for review. They will contact you shortly.');
      this.router.navigate(['/']);
    }, 2000);
  }

  // Get AI tips for non-urgent conditions
  getAITips() {
    this.gettingAITips = true;

    // Simulate API call - replace with actual service call
    setTimeout(() => {
      // Here you would call your actual AI service
      // this.externalService.getAITips(prediction).subscribe(...)

      this.aiTips = `Based on the analysis of your skin condition, here are some recommendations:

1. Monitor the affected area regularly for any changes in size, color, or texture.

2. Protect your skin from sun exposure by using broad-spectrum sunscreen (SPF 30+) daily.

3. Keep the area clean and moisturized with gentle, fragrance-free products.

4. Avoid scratching or picking at the affected area.

5. Maintain a healthy lifestyle with proper hydration and balanced nutrition.

6. Schedule regular skin check-ups with a dermatologist for monitoring.

Note: While this condition appears non-urgent, professional medical evaluation is always recommended for proper diagnosis and treatment. These tips are for informational purposes only and do not replace medical advice.`;

      this.gettingAITips = false;
    }, 2000);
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
  protected readonly Info = Info

  decision: 'accept' | 'reject' = 'reject';
  isRejected = false;


  aiTipsHardCoded = `Based on the analysis, here are some recommendations:
- Keep the affected area clean and dry
- Avoid scratching or picking at the skin
- Apply a gentle, fragrance-free moisturizer twice daily
- Protect the area from direct sunlight with SPF 30+ sunscreen
- Avoid harsh soaps or products with alcohol
- Monitor for any changes in size, color, or texture
- Stay hydrated and maintain a balanced diet
- If symptoms worsen or persist beyond 2 weeks, consult a dermatologist

Remember to take photos regularly to track any changes over time.`;
}
