package org.e.dermaalert.dermaalert.web;

import lombok.AllArgsConstructor;
import org.e.dermaalert.dermaalert.models.AiAnalysisResult;
import org.e.dermaalert.dermaalert.models.DTOs.SkinAnalysisCreateRequest;
import org.e.dermaalert.dermaalert.models.SkinAnalysis;
import org.e.dermaalert.dermaalert.service.AiAnalysisResultServiceImpl;
import org.e.dermaalert.dermaalert.service.SkinAnalysisServiceImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/skin-analysis")
public class SkinAnalysisController {
    private final SkinAnalysisServiceImpl skinAnalysisService;
    private final AiAnalysisResultServiceImpl aiAnalysisResultService;


    public SkinAnalysisController(SkinAnalysisServiceImpl skinAnalysisService, AiAnalysisResultServiceImpl aiAnalysisResultService) {
        this.skinAnalysisService = skinAnalysisService;
        this.aiAnalysisResultService = aiAnalysisResultService;
    }


    public class ResponseCombined{
        private AiAnalysisResult aiAnalysis;
        private SkinAnalysis skinAnalysis;

        public ResponseCombined() {
        }

        public ResponseCombined(AiAnalysisResult aiAnalysis, SkinAnalysis skinAnalysis) {
            this.aiAnalysis = aiAnalysis;
            this.skinAnalysis = skinAnalysis;
        }

        public AiAnalysisResult getAiAnalysis() {
            return aiAnalysis;
        }

        public SkinAnalysis getSkinAnalysis() {
            return skinAnalysis;
        }
    }

    @PostMapping("/create")
        public ResponseEntity<SkinAnalysis> createAnalysis(@RequestBody SkinAnalysisCreateRequest skinAnalysisCreateRequest){
            SkinAnalysis skinAnalysis = this.skinAnalysisService.createFullAnalysis(skinAnalysisCreateRequest.getPatientEmail(), skinAnalysisCreateRequest.getPatientEmbg(), skinAnalysisCreateRequest.getPatientNotes(), skinAnalysisCreateRequest.getAiTips(), skinAnalysisCreateRequest.getIsUrgent(), skinAnalysisCreateRequest.getConfidence(), skinAnalysisCreateRequest.getModelUsed());
        return ResponseEntity.ok(skinAnalysis);
    }

    @GetMapping("/scans/{username}")
    public List<SkinAnalysis> getScansByPatient(@PathVariable String username){
        return this.skinAnalysisService.getAllScansByPatient(username);
    }

    @GetMapping("/scans/doctor/{username}")
    public ResponseEntity<List<SkinAnalysis>> getScansByDoctor(){
        return ResponseEntity.ok(this.skinAnalysisService.getAllScans());
        // todo: ADD DOCTOR VALIDATION
    }

}
