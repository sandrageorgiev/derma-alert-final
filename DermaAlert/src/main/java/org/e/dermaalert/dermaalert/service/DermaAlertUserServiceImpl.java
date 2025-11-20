package org.e.dermaalert.dermaalert.service;

import org.e.dermaalert.dermaalert.models.DermaAlertUser;
import org.e.dermaalert.dermaalert.models.enums.Role;
import org.e.dermaalert.dermaalert.repository.DermaAlertUserRepository;
import org.springframework.stereotype.Service;

@Service
public class DermaAlertUserServiceImpl {

    private final DermaAlertUserRepository dermaAlertUserRepository;

    public DermaAlertUserServiceImpl(DermaAlertUserRepository dermaAlertUserRepository) {
        this.dermaAlertUserRepository = dermaAlertUserRepository;
    }

    public DermaAlertUser createUser(String name, String surname, String email, String password, String embg, Boolean isOnCall) {
        DermaAlertUser dau = new DermaAlertUser(name, surname, Role.PATIENT, email, password, embg, isOnCall);
        this.dermaAlertUserRepository.save(dau);
        return dau;
    }

    public DermaAlertUser loginUser(String email, String password) {
        return this.dermaAlertUserRepository.findDermaAlertUserByEmailAndPassword(email, password).orElse(null);
    }

}
