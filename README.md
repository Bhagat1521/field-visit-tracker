# Field Visit Tracker

A small offline-first React Native app for recording field visits and synchronizing them when connectivity is available.

## Requirements

- Node.js 22.11 or newer
- Android Studio with the Android SDK and a configured emulator/device
- Xcode and CocoaPods for iOS builds (macOS only)

## How to run it

From this directory:

```sh
npm install
```

Start Metro in one terminal:

```sh
npm start
```

In a second terminal, install and launch the app:

```sh
npm run android
```

On macOS, iOS can be launched with:

```sh
cd ios && pod install && cd ..
npm run ios
```

The project uses React Native CLI, not Expo. After native packages change, rebuild the app. On Windows, keep the checkout on a short path such as `C:\src\FieldVisitTracker` so the native CMake build stays under the path limit.

Once the app is open:

1. Use **New visit** to save a customer/organization and location. Contact and notes are optional.
2. Open **Visits** to review locally stored records and their sync state.
3. Pull to refresh, or tap **Sync now** when visits are still pending.

No backend or credentials are required. Pending visits sync to a local fake API as soon as the device is online.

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

The fake API deliberately stays local. Production use would replace `fakeApiSync` with an authenticated HTTP request that accepts the visit ID as an idempotency key.

## What I'd do next

1. Replace the local fake API with a real authenticated endpoint, still using the visit ID as the idempotency key.
2. Add visit detail, edit, and delete so field staff can correct a record after it is saved.
3. Show last-sync time, retry count, and per-visit sync errors more clearly on the Visits screen.
4. Add search and filters for customer, date, and pending vs synced visits.
5. Capture optional photos or a GPS pin with each visit.
6. Add CI that runs `npm test -- --runInBand` and `npm run lint` on every change, plus a release build for Android.

## Checks

```sh
npm test -- --runInBand
npm run lint
```
