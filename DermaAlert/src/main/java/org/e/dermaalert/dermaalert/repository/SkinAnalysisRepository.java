package org.e.dermaalert.dermaalert.repository;

import org.e.dermaalert.dermaalert.models.DermaAlertUser;
import org.e.dermaalert.dermaalert.models.SkinAnalysis;
import org.hibernate.boot.archive.scan.spi.ScanResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SkinAnalysisRepository extends JpaRepository<SkinAnalysis, Long> {
    List<SkinAnalysis> findAllByPatient(DermaAlertUser patient);
}
