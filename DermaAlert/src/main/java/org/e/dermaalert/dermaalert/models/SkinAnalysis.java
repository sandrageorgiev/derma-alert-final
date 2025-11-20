package org.e.dermaalert.dermaalert.models;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.e.dermaalert.dermaalert.models.enums.SkinAnalysisStatus;
import org.hibernate.annotations.JdbcTypeCode;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
public class SkinAnalysis {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime submittedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private DermaAlertUser patient;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private SkinAnalysisStatus status;

    @Column(length = 2000)
    private String patientNotes;

    @Lob
    @Column(name = "photo_data", columnDefinition = "bytea", nullable = true)
    @JdbcTypeCode(org.hibernate.type.SqlTypes.BINARY)
    private byte[] photoData;

    @Column(name = "photo_content_type", length = 100)
    private String photoContentType;

    @Column(name = "photo_filename", length = 255)
    private String photoFilename;

    @Column(name = "photo_size")
    private Long photoSize;

    @OneToOne(mappedBy = "skinAnalysis", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
//    @JoinColumn(name = "ai_analysis_result_id")
    @JsonManagedReference
    private AiAnalysisResult aiResult;

    @OneToMany(mappedBy = "analysisRequest", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<DoctorAnalysisResult> doctorConsultations = new ArrayList<>();

    public SkinAnalysis(){}
    public SkinAnalysis(LocalDateTime submittedAt, DermaAlertUser patient, SkinAnalysisStatus status, byte[] photoData, String photoContentType, String photoFilename, Long photoSize, AiAnalysisResult aiResult, List<DoctorAnalysisResult> doctorConsultations){
        this.submittedAt = submittedAt;
        this.patient = patient;
        this.status = status;
        this.photoData = photoData;
        this.photoContentType = photoContentType;
        this.photoFilename = photoFilename;
        this.photoSize = photoSize;
        this.aiResult = aiResult;
        this.doctorConsultations = doctorConsultations;
    }

    public SkinAnalysis(LocalDateTime submittedAt, DermaAlertUser patient, SkinAnalysisStatus status, String patientNotes){
        this.submittedAt = submittedAt;
        this.patient = patient;
        this.status = status;
        this.patientNotes = patientNotes;
    }

    public void setAiResult(AiAnalysisResult aiResult) {
        this.aiResult = aiResult;
    }


    public Long getId() {
        return id;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public DermaAlertUser getPatient() {
        return patient;
    }

    public SkinAnalysisStatus getStatus() {
        return status;
    }

    public String getPatientNotes() {
        return patientNotes;
    }

    public byte[] getPhotoData() {
        return photoData;
    }

    public String getPhotoContentType() {
        return photoContentType;
    }

    public String getPhotoFilename() {
        return photoFilename;
    }

    public Long getPhotoSize() {
        return photoSize;
    }

    public AiAnalysisResult getAiResult() {
        return aiResult;
    }

    public List<DoctorAnalysisResult> getDoctorConsultations() {
        return doctorConsultations;
    }
}
