import { Component, computed, input, output, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceListComponent {
  conferenceSelected = output<Conference>();
  registrationRequested = output<number>();
  conferences = input<Conference[]>([]);
  search = signal('');

  // conférences à venir, filtrées par le titre saisi
  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const now = new Date();
    return this.conferences().filter(
      (c) => c.date >= now && c.title.toLowerCase().includes(term),
    );
  });

  remaining(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  selectConference(conference: Conference): void {
    this.conferenceSelected.emit(conference);
  }

  requestRegistration(id: number): void {
    this.registrationRequested.emit(id);
  }
}
