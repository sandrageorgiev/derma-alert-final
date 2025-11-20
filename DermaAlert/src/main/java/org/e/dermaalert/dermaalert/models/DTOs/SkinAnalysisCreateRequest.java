package org.e.dermaalert.dermaalert.models.DTOs;

import lombok.Getter;


public class SkinAnalysisCreateRequest {
    String patientEmail;
    String patientEmbg;
    String patientNotes;
    String aiTips;
    Boolean isUrgent;
    Double confidence;
    String modelUsed;

    public String getPatientEmail() {
        return patientEmail;
    }

    public String getPatientEmbg() {
        return patientEmbg;
    }

    public String getPatientNotes() {
        return patientNotes;
    }

    public String getAiTips() {
        return aiTips;
    }

    public Boolean getIsUrgent() {
        return isUrgent;
    }

    public Double getConfidence() {
        return confidence;
    }

    public String getModelUsed() {
        return modelUsed;
    }

    //todo ADD IMAGE
}
