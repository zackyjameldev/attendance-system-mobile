# Attendance System - Mobile App

This is the React Native Expo mobile application for the Attendance System, used by teachers to mark attendance and students to view their attendance results.

## Tech Stack

- **Framework**: React Native with Expo 52
- **Language**: JavaScript
- **Navigation**: React Navigation
- **Storage**: Expo SecureStore
- **Styling**: React Native StyleSheet

## Project Structure

```
mobile/
├── App.js                     # Expo entry point that mounts RootNavigator
├── src/
│   ├── navigation/
│   │   └── RootNavigator.js   # Centralized stack navigation + auth bootstrap
│   ├── hooks/
│   │   └── useAuthBootstrap.js# Resolves initial route based on SecureStore
│   ├── components/
│   │   └── Loading.js         # Reusable loading component
│   ├── constants/
│   │   └── config.js          # API URL, storage keys, user roles
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── TeacherHomeScreen.js
│   │   ├── FieldSubjectsScreen.js
│   │   ├── SubjectAttendancesScreen.js
│   │   ├── MarkAttendanceScreen.js
│   │   └── StudentHomeScreen.js
│   ├── styles/
│   │   └── index.js           # Centralized styles
│   └── utils/
│       ├── api.js             # API request helpers
│       └── storage.js         # SecureStore helpers
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd mobile
   npm install
   ```

2. **Configure API URL**
   Update the `API_BASE_URL` constant in `constants/config.js`:
   ```javascript
   export const API_BASE_URL = 'http://your-api-url:3000';
   ```
   
   For Android emulator, use `http://10.0.2.2:3000`
   For iOS simulator, use `http://localhost:3000`
   For physical device, use your computer's IP address (e.g., `http://192.168.1.100:3000`)

3. **Run the App**
   ```bash
   npm start
   ```
   
   Then press:
   - `a` for Android
   - `i` for iOS
   - `w` for web

## Features

### Teacher Features

1. **Login**: Teachers can login with their credentials
2. **View Fields**: See all fields they teach
3. **View Subjects**: See subjects within each field
4. **View Attendances**: See all attendances for a subject
5. **Mark Attendance**: Check/uncheck students for active attendances
   - Only attendances that are active today and within the time range can be marked

### Student Features

1. **Login**: Students can login with their credentials
2. **View Attendance**: See attendance results for all their subjects
3. **View Statistics**: See attendance rates, present/absent days for each subject

## App Flow

### Teacher Flow
1. Login → Teacher Home (Fields List)
2. Select Field → Subjects List
3. Select Subject → Attendances List
4. Select Active Attendance → Mark Attendance (Student List with Checkboxes)

### Student Flow
1. Login → Student Home (Attendance Overview)
2. View all subjects with attendance statistics

## API Integration

The app communicates with the Next.js backend API. Make sure:

1. The backend server is running
2. CORS is properly configured (if needed)
3. The API_BASE_URL is correctly set

## Authentication

The app uses Expo SecureStore to store user tokens and roles. On login:
- User token is stored securely
- User role is stored
- App navigates based on role (Teacher or Student)

## Screens

- **LoginScreen**: Login form
- **TeacherHomeScreen**: List of fields for teacher
- **FieldSubjectsScreen**: List of subjects in a field
- **SubjectAttendancesScreen**: List of attendances for a subject
- **MarkAttendanceScreen**: Mark attendance for students
- **StudentHomeScreen**: View attendance results

## Code Organization

The updated structure mirrors the proven patterns from our other Expo project while keeping business logic specific to the attendance product:

- **Navigation (`src/navigation`)**: Contains the root navigator so the entry file stays lean.
- **Hooks (`src/hooks`)**: Shared hooks such as `useAuthBootstrap` used to resolve the initial route.
- **Constants / Utils / Screens / Components / Styles**: Same responsibilities as before, now all nested inside `src/` for cleaner imports and easier tooling configuration.

## Styling

The app uses React Native's StyleSheet for styling. All styles are centralized in `styles/index.js` for easy maintenance and consistency.

## Notes

- The app detects user role on startup and navigates accordingly
- Teachers can only mark attendance during active time windows
- Students can only view their own attendance data
- All API calls require authentication (handled via SecureStore)

## Troubleshooting

1. **Network Error**: Check API_BASE_URL and ensure backend is running
2. **Authentication Issues**: Clear app data and login again
3. **No Data**: Ensure user has proper role and data in database

