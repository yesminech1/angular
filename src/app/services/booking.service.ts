import { computed, inject, Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { ConferenceService } from './conference.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingCounts = signal<Record<number, number>>({});

  readonly totalBookings = computed(() =>
    Object.values(this.bookingCounts()).reduce((total, count) => total + count, 0),
  );
  readonly bookedConferences = computed(() =>
    this.conferenceService.conferences().filter((conference) => this.bookedCount(conference.id) > 0),
  );

  bookedCount(conferenceId: number): number {
    return this.bookingCounts()[conferenceId] ?? 0;
  }

  remainingPlaces(conference: Conference): number {
    return Math.max(
      0,
      conference.maxParticipants - conference.nbParticipants - this.bookedCount(conference.id),
    );
  }

  register(conferenceId: number): boolean {
    const conference = this.conferenceService.getById(conferenceId);

    if (!conference || this.remainingPlaces(conference) === 0) {
      return false;
    }

    this.bookingCounts.update((counts) => ({
      ...counts,
      [conferenceId]: (counts[conferenceId] ?? 0) + 1,
    }));
    return true;
  }
}
