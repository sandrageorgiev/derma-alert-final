package org.e.dermaalert.dermaalert.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.e.dermaalert.dermaalert.models.enums.SkinAnalysisStatus;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
public class DoctorAnalysisResult{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "skin_analysis_id", nullable = false)
    private SkinAnalysis analysisRequest;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id", nullable = false)
    private DermaAlertUser doctor;

    @Column(name = "doctor_diagnosis", length = 5000)
    private String doctorDiagnosis;

    public DoctorAnalysisResult(){}

    public DoctorAnalysisResult(SkinAnalysis analysisRequest, DermaAlertUser doctor, String doctorDiagnosis) {
        this.analysisRequest = analysisRequest;
        this.doctor = doctor;
        this.doctorDiagnosis = doctorDiagnosis;
    }
}
