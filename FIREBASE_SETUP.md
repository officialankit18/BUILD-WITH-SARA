# Firebase Google Auth + Firestore setup

## 1) Create Firebase project
- Firebase Console → Add project
- Build → Authentication → Sign-in method → enable **Google**
- Build → Firestore Database → **Create database**

## 2) Add web app + env
- Project settings → General → Your apps → Web app → copy config values
- Create a local `.env` (do not commit) using `.env.example`

## 3) Firestore data model
- Collection: `users`
- Document id: user `uid`
- Fields: `name`, `phone`, `email`, `photoURL`, `createdAt`, `uid`
- Collection: `inquiries`
- Document id: auto generated
- Fields: `templateTitle`, `fullName`, `phone`, `profession`, `linkedin`, `interest`, `userEmail`, `createdAt`
- Collection: `launchOfferTickets`
- Document id: user `uid`
- Fields: `offerCode`, `discountAmount`, `status`, `email`, `name`, `createdAt`, `acceptedAt`, `acceptedBy`

## 4) Admin env
Add your admin Gmail in `.env`:

```env
VITE_ADMIN_EMAILS=ay7054464@gmail.com
```

For multiple admins:

```env
VITE_ADMIN_EMAILS=admin1@gmail.com,admin2@gmail.com
```

## 5) Firestore rules
Use the same admin email in Firestore rules:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() {
      return request.auth != null;
    }

    function isAdmin() {
      return isSignedIn() && request.auth.token.email in [
        'ay7054464@gmail.com'
      ];
    }

    match /users/{userId} {
      allow create, update, read: if isSignedIn() && request.auth.uid == userId;
      allow read: if isAdmin();
    }

    match /inquiries/{inquiryId} {
      allow create: if isSignedIn();
      allow read, update: if isAdmin();
    }

    match /launchOfferTickets/{userId} {
      allow create, read: if isSignedIn() && request.auth.uid == userId;
      allow read, update: if isAdmin();
    }
  }
}
```
