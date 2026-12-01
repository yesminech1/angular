import { Component, computed, signal } from '@angular/core';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { Profile } from './profile/profile';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { Footer } from './footer/footer';
import { ConferenceListComponent } from './conference-list/conference-list';
import { ConferenceDetails } from './conferencedetails/conferencedetails';
import { Conference } from './models/conference';
import { ConferenceList } from './models/conference-list';

@Component({
  selector: 'app-root',
  imports: [Header, Navbar, Profile, Friends, Notifications, ConferenceListComponent, ConferenceDetails, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  conferences = signal<Conference[]>(ConferenceList);
  selectedConferenceId = signal<number | null>(null);
  selectedConference = computed(
    () => this.conferences().find((conference) => conference.id === this.selectedConferenceId()) ?? null,
  );

  register(id: number): void {
    this.conferences.update((conferences) =>
      conferences.map((conference) =>
        conference.id === id && conference.nbParticipants < conference.maxParticipants
          ? { ...conference, nbParticipants: conference.nbParticipants + 1 }
          : conference,
      ),
    );
  }
}
