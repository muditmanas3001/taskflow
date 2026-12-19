# TaskFlow – task manager for gig workers

React Native (Expo, TypeScript) · Firebase Auth + Firestore · Zustand · Clean Architecture

## Features
- Register / log in with email + password (Firebase Auth), friendly error messages
- Session is stored on the device, so users stay logged in after closing the app
- Create, view, edit, delete tasks (title, description, due date, priority)
- Mark tasks complete / incomplete
- Filter by status (All / To do / Done) and priority (Any / High / Medium / Low)
- List is always sorted by due date, earliest first; overdue tasks are highlighted
- Tasks live in Firestore under `users/{uid}/tasks`, are cached offline by the SDK, and update live

## Run it
1. Install Node.js LTS from https://nodejs.org
2. `npm install`
3. Create a Firebase project (see below) and copy `.env.example` to `.env`, then fill in the values
4. `npx expo start`
5. Install **Expo Go** on your phone, scan the QR code (phone and laptop on the same Wi-Fi)

## Firebase setup (one time, ~5 minutes)
1. https://console.firebase.google.com → **Add project**
2. **Build → Authentication → Get started → Email/Password → Enable → Save**
3. **Build → Firestore Database → Create database** → pick a region → start in *production mode*
4. In Firestore open the **Rules** tab, paste the contents of `firestore.rules`, click **Publish**
5. **Project settings (gear icon) → General → Your apps → Web (</>)** → register an app → copy the `firebaseConfig` values into `.env`

## Architecture
```
src/
  domain/          Pure TypeScript. No Firebase, no React.
    entities/        Task, User
    repositories/    Interfaces (AuthRepository, TaskRepository)
    usecases/        Validation + business rules, filtering and sorting
  data/            Implements the interfaces with Firebase
  di/              Wires use cases to implementations (one file)
  presentation/    Everything the user sees
    store/           Zustand stores (state management)
    navigation/      Login/Register vs Tasks/TaskForm
    screens/ components/
  core/            Firebase init, theme
```
Dependencies point inward: presentation → domain ← data. To swap Firebase for another backend,
only `src/data` and `src/di` change.

## Notes
- The brief mentions Bloc/Riverpod, which are Flutter libraries. The React Native equivalent used here is Zustand.
