package org.e.dermaalert.dermaalert.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
public class AiAnalysisResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String aiTips;

    private Boolean isUrgent;

    private Double confidence;

    private String modelUsed;

    @OneToOne
    @JoinColumn(name = "skin_analysis_id")
    @JsonBackReference
    private SkinAnalysis skinAnalysis;


    public AiAnalysisResult(){}

    public AiAnalysisResult(String aiTips, Boolean isUrgent, Double confidence, String modelUsed, SkinAnalysis skinAnalysis) {
        this.aiTips = aiTips;
        this.isUrgent = isUrgent;
        this.confidence = confidence;
        this.modelUsed = modelUsed;
        this.skinAnalysis = skinAnalysis;
    }


    public Long getId() {
        return id;
    }

    public String getAiTips() {
        return aiTips;
    }

    public Boolean getUrgent() {
        return isUrgent;
    }

    public Double getConfidence() {
        return confidence;
    }

    public String getModelUsed() {
        return modelUsed;
    }

    public SkinAnalysis getSkinAnalysis() {
        return skinAnalysis;
    }
}
