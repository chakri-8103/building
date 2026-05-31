# Construction Management MVP

Angular-first construction management app for Pedha Mastris.

## MVP Stack

```text
Angular
Google Sign In
Google Apps Script
Google Spreadsheet
```

Keep this version simple. Do not add Node.js, PostgreSQL, Prisma, JWT, refresh tokens, or a complex backend for the MVP.

## Current Focus

Build the Angular screens first:

1. Dashboard
2. Sidebar and layout
3. Buildings
4. People
5. Attendance
6. Transactions

Google login can be completed after the core screens are ready. The app currently allows protected screens while the Google OAuth client ID is still a placeholder. After the real client ID is added, the auth guard will require login automatically.

## Data Flow

```text
Login
Google email
Check allowed email
Check spreadsheet mapping
Find spreadsheet ID
Load data
Show Buildings, People, Attendance, Transactions
```

Example:

```text
janapaneedichakradhar@gmail.com -> Dashboard
other@gmail.com -> Access Denied
```

For the MVP, only this email is allowed:

```text
janapaneedichakradhar@gmail.com
```

Later, `allowedEmails` can be loaded from Google Spreadsheet or Apps Script instead of being hardcoded in the Angular environment file.

## Google Login Setup

Create the OAuth client one time:

1. Open Google Cloud Console.
2. Create or select a project.
3. Configure OAuth consent screen.
4. Create an OAuth Client ID for a web application.
5. Add `http://localhost:4200` to authorized JavaScript origins.
6. Copy the client ID.
7. Paste it in `src/environments/environment.ts`.

```ts
export const environment = {
  production: false,
  googleClientId: 'YOUR_GOOGLE_CLIENT_ID',
  allowedEmails: ['janapaneedichakradhar@gmail.com'],
};
```

Replace `YOUR_GOOGLE_CLIENT_ID` with the real value:

```ts
export const environment = {
  production: false,
  googleClientId: '1234567890-example.apps.googleusercontent.com',
  allowedEmails: ['janapaneedichakradhar@gmail.com'],
};
```

## Development

Use `npm.cmd` on Windows PowerShell because script execution policy may block `npm`.

```powershell
npm.cmd run start -- --host localhost --port 4200
```

Build:

```powershell
npm.cmd run build
```
