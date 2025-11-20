package org.e.dermaalert.dermaalert.repository;

import org.e.dermaalert.dermaalert.models.DoctorAnalysisResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorAnalysisResultRepository extends JpaRepository<DoctorAnalysisResult, Long> {
}
