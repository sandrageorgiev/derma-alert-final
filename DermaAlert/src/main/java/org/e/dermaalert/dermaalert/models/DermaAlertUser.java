package org.e.dermaalert.dermaalert.models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import org.e.dermaalert.dermaalert.models.enums.Role;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class DermaAlertUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String surname;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String email;

    private String password;

    private String embg;

    private Boolean isOnCall;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSurname() {
        return surname;
    }

    public void setSurname(String surname) {
        this.surname = surname;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmbg() {
        return embg;
    }

    public void setEmbg(String embg) {
        this.embg = embg;
    }

    public void setIsOnCall(Boolean isOnCall) {this.isOnCall = isOnCall;}

    public Boolean getOnCall() {return this.isOnCall; }

    public DermaAlertUser(){}
    public DermaAlertUser(String name, String surname, Role role, String email, String password, String embg, Boolean isOnCall) {
        this.name = name;
        this.surname = surname;
        this.role = role;
        this.email = email;
        this.password = password;
        this.embg = embg;
        this.isOnCall = isOnCall;
    }
}
