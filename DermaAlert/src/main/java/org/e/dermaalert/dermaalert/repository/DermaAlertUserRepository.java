package org.e.dermaalert.dermaalert.repository;

import org.e.dermaalert.dermaalert.models.DermaAlertUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DermaAlertUserRepository extends JpaRepository<DermaAlertUser, Long> {
    Optional<DermaAlertUser> findDermaAlertUserByEmailAndPassword(String email, String password);
    Optional<DermaAlertUser> findDermaAlertUserByEmail(String username);
    Optional<DermaAlertUser> findDermaAlertUserByEmbg(String embg);
}
