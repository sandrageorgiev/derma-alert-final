package org.e.dermaalert.dermaalert.web.AiMockApi;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/mock-api")
public class AiMockApiController {

    @PostMapping("/analyze-image")
    public ResponseEntity<Map<String, Object>> analyzeImage(@RequestParam("image") MultipartFile image) {
        // Simulate mock AI processing
        Random random = new Random();

        Map<String, Object> response = new HashMap<>();
        response.put("aiTips", "Ensure even lighting and clear focus for better analysis.");
        response.put("isUrgent", random.nextBoolean());
        response.put("confidence", 0.5 + (random.nextDouble() * 0.5)); // random confidence between 0.5 and 1.0
        response.put("modelUsed", "gpt-5-vision-preview");

        return ResponseEntity.ok(response);
    }
}
