import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { ConferencesPage } from './pages/conferences-page/conferences-page';
import { AdminPage } from './pages/admin-page/admin-page';
import { Profile } from './profile/profile';
import { Friends } from './friends/friends';
import { Notifications } from './notifications/notifications';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'accueil' },
  { path: 'accueil', component: HomePage, title: 'Accueil' },
  { path: 'profil', component: Profile, title: 'Profil' },
  { path: 'conferences', component: ConferencesPage, title: 'Conférences' },
  { path: 'amis', component: Friends, title: 'Amis' },
  { path: 'notifications', component: Notifications, title: 'Notifications' },
  { path: 'admin', component: AdminPage, title: 'Admin' },
  { path: '**', component: NotFoundPage, title: 'Page introuvable' },
];
