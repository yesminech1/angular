# ConferenceApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Services et injection de dépendances

- `ConferenceService` centralise le catalogue, le filtrage par titre et le nombre de conférences affiché dans la navigation.
- `BookingService` gère les inscriptions, le nombre de places restantes et le total des réservations avec des Signals.
- Les deux services utilisent `providedIn: 'root'` : Angular fournit une instance partagée dans toute l’application. Le compteur affiché dans `Navbar` reste donc synchronisé avec les inscriptions faites depuis la liste ou les détails.
- `ConferenceListComponent` conserve uniquement l’affichage, la saisie du filtre et la sélection. `Navbar` affiche le total fourni par `BookingService`; elle ne récupère ni ne filtre le catalogue et n’instancie aucun composant.
- `app.routes.ts` associe les entrées Accueil, Profil, Conférences, Amis, Notifications et Admin à leur page Angular. La navigation utilise `RouterLink` et le contenu de la page active s’affiche dans `RouterOutlet`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
