import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../models/conference';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conferencedetails',
  imports: [DatePipe],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css',
})
export class ConferenceDetails {
  conference = input<Conference | null>(null);
  readonly bookingService = inject(BookingService);

  register(id: number): void {
    this.bookingService.register(id);
  }
}
