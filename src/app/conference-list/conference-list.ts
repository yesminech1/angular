import { Component, computed, inject, output, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceListComponent {
  conferenceSelected = output<Conference>();
  private readonly conferenceService = inject(ConferenceService);
  readonly bookingService = inject(BookingService);
  search = signal('');

  // Le filtrage par titre est centralisé dans ConferenceService.
  filtered = computed(() => {
    return this.conferenceService.filterByTitle(this.search());
  });

  remaining(c: Conference): number {
    return this.bookingService.remainingPlaces(c);
  }

  selectConference(conference: Conference): void {
    this.conferenceSelected.emit(conference);
  }

  register(id: number): void {
    this.bookingService.register(id);
  }
}
