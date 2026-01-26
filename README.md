# GB Pantry Manager

[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.12.4-orange)](https://firebase.google.com/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5.16.6-blue)](https://mui.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**[🚀 Live Demo](https://gb-pantry-manager.vercel.app/)**

A smart pantry inventory management system that helps you track your food items, monitor expiry dates, and reduce food waste. Built with Next.js, React, and Firebase.

## Features

- **User Authentication**: Secure email/password authentication with Firebase Auth
- **Password Reset**: Built-in password recovery functionality
- **Item Management**: Add, edit, and delete pantry items with ease
- **Smart Duplicate Detection**: Automatically updates quantity for duplicate items
- **Expiry Date Tracking**: Visual indicators for items nearing expiry or already expired
- **Search & Filter**: Search items by name and filter by category
- **Sorting Options**: Sort items by name, quantity, or expiry date
- **Category Organization**: Organize items into categories (Fruits, Vegetables, Dairy, etc.)
- **History Tracking**: View your pantry history and past changes
- **Real-time Updates**: Instant synchronization across all devices
- **User Isolation**: Each user's data is completely private and secure

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14.2.5 | React framework with server-side rendering |
| React 18 | UI component library |
| Firebase Authentication | User authentication and authorization |
| Cloud Firestore | NoSQL database for storing pantry items |
| Material-UI 5.16.6 | Component library for modern UI |
| Emotion | CSS-in-JS styling solution |

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun
- A Firebase account

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Goodluck07/GBPantryManager.git
cd GBPantryManager
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Firebase Configuration

#### Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, click on the web icon (</>) to add a web app
4. Register your app and copy the configuration values

#### Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** authentication

#### Create Firestore Database

1. Go to **Firestore Database** in Firebase Console
2. Click "Create database"
3. Start in **production mode** or **test mode** (we'll add security rules next)
4. Choose a Cloud Firestore location

#### Set Up Security Rules

In Firestore Database, go to the **Rules** tab and add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Pantry items - users can only access their own items
    match /pantryItems/{itemId} {
      allow read, write: if request.auth != null &&
                          request.auth.uid == resource.data.userId;
      allow create: if request.auth != null &&
                       request.auth.uid == request.resource.data.userId;
    }

    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 4. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Update `.env.local` with your Firebase configuration values from the Firebase Console:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
GBPantryManager/
├── pages/
│   ├── index.js          # Landing page with auth redirect
│   ├── auth.js           # Authentication page (sign in/up/reset)
│   ├── pantry.js         # Main pantry management interface
│   └── api/              # API routes
├── src/
│   ├── AddItemForm.js    # Form component for adding/editing items
│   ├── PantryList.js     # List component for displaying items
│   ├── PantryForm.js     # Form component for item management
│   └── PantryHistory.js  # Component for viewing history
├── firebase.js           # Firebase configuration and initialization
├── styles/               # CSS modules and global styles
└── public/               # Static assets
```

## Usage

### Sign Up / Sign In

1. Navigate to the application
2. Click "Sign Up" to create a new account or "Sign In" if you have an account
3. Use the "Forgot Password?" link if you need to reset your password

### Adding Items

1. After signing in, click the "Add New Item" button
2. Fill in the item details:
   - Item name
   - Quantity
   - Expiry date
   - Category
3. Click "Save" to add the item

The system will automatically detect duplicates (same name, expiry date, and category) and update the quantity instead of creating a new entry.

### Managing Items

- **Edit**: Click the edit icon on any item card to modify its details
- **Delete**: Click the delete icon to remove an item
- **Search**: Use the search bar to find items by name
- **Filter**: Select a category from the dropdown to filter items
- **Sort**: Choose how to sort items (by name, quantity, or expiry date)

### Expiry Tracking

Items are color-coded based on expiry status:
- **Red (Expired)**: Item has passed its expiry date
- **Orange (Near Expiry)**: Item will expire within 7 days
- **Normal**: Item is fresh

## Deployment

### Deploy on Vercel

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your environment variables in Vercel project settings
4. Deploy

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Security Features

- **Environment Variables**: Firebase credentials are stored securely in environment variables
- **Client-Side Only Initialization**: Firebase is initialized only on the client-side to prevent SSR issues
- **User Data Isolation**: Firestore security rules ensure users can only access their own data
- **Secure Authentication**: Firebase Authentication handles password hashing and security
- **Protected Routes**: Authentication state is checked before accessing pantry features

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

**Goodluck Badewole**
- GitHub: [@Goodluck07](https://github.com/Goodluck07)

---

&copy; GB Pantry Manager
