import { Injectable, NgZone } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IdleService {
  private idleTime = 3000000; // 3 minutes en ms
  private countdownTime = 5;  // 5 secondes
  private idleTimeout: any;
  private countdownInterval: any;

  private onCountdownCallback!: (count: number) => void;
  private onLogoutCallback!: () => void;

  constructor(private ngZone: NgZone) {}

  startMonitoring(logoutCallback: () => void, countdownCallback: (count: number) => void) {
    this.onLogoutCallback = logoutCallback;
    this.onCountdownCallback = countdownCallback;

    const resetTimer = () => {
      clearTimeout(this.idleTimeout);
      clearInterval(this.countdownInterval);

      this.idleTimeout = setTimeout(() => this.startCountdown(), this.idleTime);
    };

    ['mousemove', 'mousedown', 'keypress', 'scroll', 'touchstart'].forEach(event => {
      window.addEventListener(event, () => this.ngZone.run(() => resetTimer()));
    });

    resetTimer(); // démarre le timer initial
  }

  private startCountdown() {
    let countdown = this.countdownTime;
    this.onCountdownCallback(countdown);

    this.countdownInterval = setInterval(() => {
      countdown--;
      this.onCountdownCallback(countdown);

      if (countdown <= 0) {
        clearInterval(this.countdownInterval);
        this.onLogoutCallback();
      }
    }, 1000);
  }

  cancelCountdown() {
    clearInterval(this.countdownInterval);
    this.onCountdownCallback(0); // ferme la modal
    this.startMonitoring(this.onLogoutCallback, this.onCountdownCallback); // reset le timer
  }
}
