import { CounterStore } from './core/store/counter';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserStore } from './core/store/user';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('SignalReactiveDemo');
  isLoggedIn = signal(false);
  //constructor(public counterStore: CounterStore) {}
  constructor(
    public counterStore: CounterStore,
    public userStore: UserStore,
  ) {}
  toggleLogin() {
    this.isLoggedIn.set(!this.isLoggedIn());
  }
  role = signal<'admin' | 'user'>('user');
  features = signal<string[]>(['Dashboard', 'Profile', 'Settings']);
  makeAdmin() {
    if (this.role() === 'admin') {
      this.role.set('user');
      this.features.set(['Dashboard', 'Profile', 'Settings']);
    } else {
      this.role.set('admin');
      this.features.set([...this.features(), 'Admin Panel', 'User Management ']);
    }
  }
}
