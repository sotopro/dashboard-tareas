import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { ConectionStateCard } from './components/conection-state-card/conection-state-card';
import { CustomForm } from './components/custom-form/custom-form';
import { Header } from './components/header/header';
import { ServerCard } from './components/server-card/server-card';
import { TableServices } from './components/table-services/table-services';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Header, ServerCard, CustomForm, ConectionStateCard, TableServices],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  projectName = signal('Sistema de Control de Tareas');
  userRole = signal('Administrador');

  pendingTasks = signal(10);
  completedTasks = signal(12);

  lastUpdate = signal(new Date());

  totalTasks = computed(() => this.pendingTasks() + this.completedTasks());

  percentCompleted = computed(() => {
    if (this.totalTasks() === 0) {
      return 0;
    }
    return Math.round((this.completedTasks() / this.totalTasks()) * 100);
  });

  addTask() {
    this.pendingTasks.update((value) => value + 1);
    this.lastUpdate.set(new Date());
  }

  completeTask() {
    if (this.pendingTasks() > 0) {
      this.pendingTasks.update((value) => value - 1);
      this.completedTasks.update((value) => value + 1);
      this.lastUpdate.set(new Date());
    }
  }
  resetTasks() {
    this.pendingTasks.set(10);
    this.completedTasks.set(12);
    this.lastUpdate.set(new Date());
  }
}
