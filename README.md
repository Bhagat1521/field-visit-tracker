# Field Visit Tracker

A small offline-first React Native app for recording field visits and synchronizing them when connectivity is available.

## Requirements

- Node.js 22.11 or newer
- Android Studio with the Android SDK and a configured emulator/device
- Xcode and CocoaPods for iOS builds (macOS only)

## Setup

From this directory:

```sh
npm install
npm start
```

In another terminal, run the app:

```sh
npm run android
# or, on macOS:
npm run ios
```

For iOS, install native pods after adding native dependencies:

```sh
cd ios && pod install && cd ..
```

The project uses React Native CLI (not Expo). The Android Gradle setup is already in the repository. Rebuild the native app after installing native packages.

On Windows, extract the project into a short path such as `C:\src\FieldVisitTracker` before building. The native CMake toolchain can exceed Windows' path limit when the checkout or Gradle cache lives under a deeply nested directory.

## App flow

The **New visit** screen captures customer/organization and location (required), plus an optional contact and notes. The **Visits** screen lists locally saved records with their sync state. Pull to refresh reloads the local list, and **Sync now** retries pending visits.

## Architecture

- `App.jsx` mounts the safe-area provider and the field visits experience.
- `src/screens/` contains the New visit and Visits screens.
- `src/components/` holds the shared glass-style UI pieces.
- `src/hooks/useFieldVisits.js` owns form state, validation, connectivity, refresh, and save/sync actions.
- `src/storage/database.js` uses Nitro SQLite to create a `visits` table and provide the local repository. Each visit is committed locally with `pending` status before a sync is attempted. The primary key is a stable visit ID.
- `src/services/syncService.js` watches NetInfo, sends pending rows to a local fake API receipt table, marks rows synced only after acceptance, and preserves rows plus error details on failure. It serializes concurrent sync calls and retries failures with exponential backoff (up to 30 seconds). Both visit IDs and fake API receipt IDs are unique, so retries (including a retry after an interrupted sync) do not create duplicate visits or receipts.
- `android/` and `ios/` contain the native React Native CLI projects. Native dependencies are autolinked through the React Native Gradle/CocoaPods setup.

The fake API deliberately stays local; no backend or credentials are required. Production use would replace `fakeApiSync` with an authenticated HTTP request that accepts the visit ID as an idempotency key.

## Checks

```sh
npm test -- --runInBand
npm run lint
```
