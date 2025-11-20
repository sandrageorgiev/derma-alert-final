package org.e.dermaalert.dermaalert.service;

import org.e.dermaalert.dermaalert.models.AiAnalysisResult;
import org.e.dermaalert.dermaalert.models.DTOs.SkinAnalysisCreateRequest;
import org.e.dermaalert.dermaalert.models.SkinAnalysis;
import org.e.dermaalert.dermaalert.repository.AiAnalysisResultRepository;
import org.e.dermaalert.dermaalert.repository.DermaAlertUserRepository;
import org.e.dermaalert.dermaalert.repository.SkinAnalysisRepository;
import org.springframework.stereotype.Service;

@Service
public class AiAnalysisResultServiceImpl {
    private AiAnalysisResultRepository aiAnalysisResultRepository;
    private DermaAlertUserRepository dermaAlertUserRepository;
    private SkinAnalysisRepository skinAnalysisRepository;


    public AiAnalysisResultServiceImpl(AiAnalysisResultRepository aiAnalysisResultRepository, DermaAlertUserRepository dermaAlertUserRepository, SkinAnalysisRepository skinAnalysisRepository) {
        this.aiAnalysisResultRepository = aiAnalysisResultRepository;
        this.dermaAlertUserRepository = dermaAlertUserRepository;
        this.skinAnalysisRepository = skinAnalysisRepository;
    }

    public AiAnalysisResult createAiAnalysis(String aiTips, Boolean isUrgent, Double confidence, String modelUsed, SkinAnalysis skinAnalysis){
        AiAnalysisResult aiAnalysisResult = new AiAnalysisResult(aiTips,isUrgent, confidence, modelUsed, skinAnalysis);

        return this.aiAnalysisResultRepository.save(aiAnalysisResult);
    }

}
