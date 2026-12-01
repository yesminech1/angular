import { Component, inject } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { ConferenceService } from '../services/conference.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly bookingService = inject(BookingService);
  readonly conferenceService = inject(ConferenceService);
}
