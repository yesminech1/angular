import { Component, signal } from '@angular/core';
import { Conference } from '../../models/conference';
import { ConferenceListComponent } from '../../conference-list/conference-list';
import { ConferenceDetails } from '../../conferencedetails/conferencedetails';

@Component({
  selector: 'app-conferences-page',
  imports: [ConferenceListComponent, ConferenceDetails],
  templateUrl: './conferences-page.html',
  styleUrl: './conferences-page.css',
})
export class ConferencesPage {
  selectedConference = signal<Conference | null>(null);
}
