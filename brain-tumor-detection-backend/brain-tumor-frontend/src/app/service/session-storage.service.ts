import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionStorageService {

  setUserData(username: string, role: string, isOnCall: boolean): void {
    sessionStorage.setItem('username', username);
    sessionStorage.setItem('role', role);
    sessionStorage.setItem('isOnCall', isOnCall.toString())
  }

  getUsername(): string | null {
    return sessionStorage.getItem('username');
  }

  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  getIsOnCall(): string | null {
    return sessionStorage.getItem('isOnCall');
  }

  changeIsOnCall() {
    sessionStorage.setItem('isOnCall', sessionStorage.getItem('isOnCall')!!)
  }

  clear(): void {
    sessionStorage.clear();
  }
}
