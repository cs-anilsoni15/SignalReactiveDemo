import { Injectable, signal } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class CounterStore {
  public count = signal(0);
  increment() {
    this.count.set(this.count() + 1);
  }
  decrement() {
    if (this.count() > 0) {
      this.count.set(this.count() - 1);
    }
  }
  reset() {
    this.count.set(0);
  }
}
