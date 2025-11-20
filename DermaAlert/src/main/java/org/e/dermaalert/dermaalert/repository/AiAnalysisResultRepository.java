package org.e.dermaalert.dermaalert.repository;

import org.e.dermaalert.dermaalert.models.AiAnalysisResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AiAnalysisResultRepository extends JpaRepository<AiAnalysisResult, Long> {

}
