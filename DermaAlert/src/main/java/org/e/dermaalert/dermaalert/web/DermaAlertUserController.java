package org.e.dermaalert.dermaalert.web;

import org.e.dermaalert.dermaalert.models.DTOs.UserLoginRequest;
import org.e.dermaalert.dermaalert.models.DTOs.UserRequest;
import org.e.dermaalert.dermaalert.models.DermaAlertUser;
import org.e.dermaalert.dermaalert.repository.DermaAlertUserRepository;
import org.e.dermaalert.dermaalert.service.DermaAlertUserServiceImpl;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/user")
public class DermaAlertUserController {
    private final DermaAlertUserServiceImpl daService;
    private final DermaAlertUserRepository daRepository;

    public DermaAlertUserController(DermaAlertUserServiceImpl daService, DermaAlertUserRepository daRepository) {
        this.daService = daService;
        this.daRepository = daRepository;
    }

//    --- WEB

    @PostMapping("/create")
    public void createUser(
            @RequestBody UserRequest userRequest
    ) {
        this.daService.createUser(userRequest.name, userRequest.surname, userRequest.email, userRequest.password, userRequest.embg, false);
    }

    @PostMapping("/login")
    public ResponseEntity<DermaAlertUser> login(
            @RequestBody UserLoginRequest userLoginRequest
    ) throws ChangeSetPersister.NotFoundException {
        DermaAlertUser user = this.daService.loginUser(userLoginRequest.email, userLoginRequest.password);
        if (user != null){
            return ResponseEntity.ok(user);
        }
        else {
            throw new ChangeSetPersister.NotFoundException();
        }
    }

    @PostMapping("/isOnCall")
    public ResponseEntity<Boolean> login(
            @RequestParam String username,
            @RequestParam Boolean isOnCall
    ) throws ChangeSetPersister.NotFoundException {
        DermaAlertUser user = this.daRepository.findDermaAlertUserByEmail(username).orElse(null);
        if (user != null){
            user.setIsOnCall(isOnCall);
            this.daRepository.save(user);
            return ResponseEntity.ok(isOnCall);
        }
        else {
            throw new ChangeSetPersister.NotFoundException();
        }
    }


}