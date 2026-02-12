import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-server-card',
  templateUrl: './server-card.html',
  styleUrl: './server-card.css',
})
export class ServerCard {
  serverName = signal('TestServer');
  serverIP = signal('192.168.1.1');
  serverPort = signal(8080);

  isServerActive = signal(false);

  messageState = computed(() =>
    this.isServerActive() ? 'Online - Server sync data ...' : 'Offline - Server is inactive',
  );

  colorState = computed(() => (this.isServerActive() ? 'green' : 'red'));

  iconState = computed(() =>
    this.isServerActive()
      ? 'https://img.icons8.com/fluency/48/ok.png'
      : 'https://img.icons8.com/fluency/48/cancel.png',
  );

  toggleServerStatus() {
    this.isServerActive.update((value) => !value);
  }
}
