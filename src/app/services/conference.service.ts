import { computed, Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceList } from '../models/conference-list';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly conferenceState = signal<Conference[]>(ConferenceList);
  readonly conferences = this.conferenceState.asReadonly();
  readonly conferenceCount = computed(() => this.conferenceState().length);

  getById(id: number): Conference | undefined {
    return this.conferenceState().find((conference) => conference.id === id);
  }

  filterByTitle(searchTerm: string): Conference[] {
    const term = searchTerm.trim().toLowerCase();

    return this.conferenceState().filter(
      (conference) => conference.title.toLowerCase().includes(term),
    );
  }
}
