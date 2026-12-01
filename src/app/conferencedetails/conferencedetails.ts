import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conferencedetails',
  imports: [DatePipe],
  templateUrl: './conferencedetails.html',
  styleUrl: './conferencedetails.css',
})
export class ConferenceDetails {
  conference = input<Conference | null>(null);
  registrationRequested = output<number>();
}
