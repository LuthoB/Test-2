# ShopEZ Mobile App

ShopEZ is a mobile e-commerce application built with React Native and Expo. It allows users to browse products, manage a shopping cart, and authenticate using Firebase.

---

## Setup and Installation

Follow these steps to get your development environment set up.

### 1. Clone the Repository
The project is using the "master" branch
First, clone the project to your local machine.

```bash
git clone https://github.com/LuthoB/DSW-Test-2.git
cd ShopEZ
```

### 2. Install Dependencies

Use:

```bash
npm install


### 3. Configure Firebase

This project requires a Firebase project to handle authentication and the shopping cart database.

1.  Create a new project on the [Firebase Console](https://console.firebase.google.com/).
2.  Enable **Authentication** (with the Email/Password sign-in method).
3.  Enable **Realtime Database**.
4.  In your Firebase project settings, find your web app's configuration object.
5.  Create a file named `firebaseConfig.js` inside the `config/` directory.
6.  Copy and paste the following code into `config/firebaseConfig.js`, replacing the placeholder values with your actual Firebase project credentials.


// config/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;
```

---

## Running the Application

1.  **Start the Metro Bundler**

    Run the following command in the project's root directory:

    ```bash
    npx expo start
    ```

2.  **Run on Your Device**

    - Open the **Expo Go** app on your mobile device.
    - Scan the QR code displayed in the terminal or your web browser.
    - The app will build and load onto your device.
