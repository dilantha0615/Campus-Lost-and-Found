# CampusLostAndFound

A React Native (Expo) mobile application built with **Firebase Cloud Firestore** for real-time campus lost-and-found notices.

## Features Implemented
- **Cloud Firestore Integration**: Configured using the Firebase Modular JavaScript Web SDK (`firebase/app` and `firebase/firestore`).
- **Real-Time Synchronization (`onSnapshot`)**: Automatically updates the feed across devices whenever notices are created, updated, toggled, or deleted.
- **Full CRUD Operations**:
  - **Create**: Post new Lost or Found item notices with title, location, and contact details.
  - **Read**: Filter live notices by `All`, `Lost`, or `Found`, alongside live summary counters.
  - **Update**: Quick-toggle item status (`Mark as Found` / `Mark as Lost`) or edit full notice details via a modal.
  - **Delete**: Remove notices permanently with a confirmation dialog.