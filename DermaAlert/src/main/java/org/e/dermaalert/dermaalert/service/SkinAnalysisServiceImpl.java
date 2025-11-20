package org.e.dermaalert.dermaalert.service;

import org.e.dermaalert.dermaalert.models.AiAnalysisResult;
import org.e.dermaalert.dermaalert.models.DermaAlertUser;
import org.e.dermaalert.dermaalert.models.SkinAnalysis;
import org.e.dermaalert.dermaalert.models.enums.SkinAnalysisStatus;
import org.e.dermaalert.dermaalert.repository.DermaAlertUserRepository;
import org.e.dermaalert.dermaalert.repository.SkinAnalysisRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SkinAnalysisServiceImpl {
    private final SkinAnalysisRepository skinAnalysisRepository;
    private final DermaAlertUserRepository dermaAlertUserRepository;
    private final DermaAlertUserServiceImpl dermaAlertUserService;

    public SkinAnalysisServiceImpl(SkinAnalysisRepository skinAnalysisRepository, DermaAlertUserRepository dermaAlertUserRepository, DermaAlertUserServiceImpl dermaAlertUserService) {
        this.skinAnalysisRepository = skinAnalysisRepository;
        this.dermaAlertUserRepository = dermaAlertUserRepository;
        this.dermaAlertUserService = dermaAlertUserService;
    }

    public SkinAnalysis createSkinAnalysis(String patientEmail, String patientEmbg, String patientNotes){
        DermaAlertUser patient = this.dermaAlertUserRepository.findDermaAlertUserByEmail(patientEmail).orElse(null);
        if (patient == null){
            patient = this.dermaAlertUserService.createUser("/", "/", patientEmail, "123456789", patientEmbg, false);
        }
        SkinAnalysis skinAnalysis = new SkinAnalysis(LocalDateTime.now(), patient, SkinAnalysisStatus.AI_ANALYZED, patientNotes);
        return this.skinAnalysisRepository.save(skinAnalysis);

    }

    public SkinAnalysis createFullAnalysis(String patientEmail, String patientEmbg, String patientNotes,
                                           String aiTips, Boolean isUrgent, Double confidence, String modelUsed) {
        DermaAlertUser patient = this.dermaAlertUserRepository
                .findDermaAlertUserByEmail(patientEmail)
                .orElseGet(() -> this.dermaAlertUserService.createUser("/", "/", patientEmail, "123456789", patientEmbg, false));

        SkinAnalysis skinAnalysis = new SkinAnalysis(LocalDateTime.now(), patient, SkinAnalysisStatus.AI_ANALYZED, patientNotes);
        AiAnalysisResult aiAnalysisResult = new AiAnalysisResult(aiTips, isUrgent, confidence, modelUsed, skinAnalysis);

        skinAnalysis.setAiResult(aiAnalysisResult);

        return this.skinAnalysisRepository.save(skinAnalysis); // cascade saves AI too
    }

    public List<SkinAnalysis> getAllScansByPatient(String username){
        DermaAlertUser patient = this.dermaAlertUserRepository.findDermaAlertUserByEmail(username).orElse(null);

        return this.skinAnalysisRepository.findAllByPatient(patient);

    }

    public List<SkinAnalysis> getAllScans(){
        return this.skinAnalysisRepository.findAll();
    }

}
