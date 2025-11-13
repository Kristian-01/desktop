# Desktop Authentication Setup Guide

## ✅ IMPLEMENTED: Firebase Authentication with Single Admin Email

The desktop application now has **Firebase Authentication** integrated with strict access control. Only **ONE specific admin email** can access the system.

---

## 🔐 How It Works

### 1. **Allowed Admin Email**
- **Only this email can login**: `admin@nine27pharmacy.com`
- Any other email will be **rejected** even if it has valid credentials in Firebase

### 2. **Login Flow**
1. App starts → Shows `login.html` page
2. User enters email and password
3. System checks if email is `admin@nine27pharmacy.com`
4. If YES: Attempts Firebase Authentication
5. If authentication succeeds → Loads dashboard (`index.html`)
6. If NO: Shows error "Access denied. Only admin can access this system."

### 3. **Security Features**
- ✅ Email validation before Firebase Auth attempt
- ✅ Only admin email allowed (hardcoded in `firebase-bridge.js`)
- ✅ Firebase Authentication for secure login
- ✅ Logout functionality returns to login page
- ✅ Session management handled by Firebase

---

## 📁 Files Modified

### 1. **firebase-bridge.js**
- Added Firebase Auth imports
- Created `ALLOWED_ADMIN_EMAIL` constant
- Added authentication functions:
  - `login(email, password)` - Validates admin email then authenticates
  - `logout()` - Signs out user
  - `getCurrentUser()` - Gets current logged-in user
  - `isAuthenticated()` - Checks if user is logged in

### 2. **login.html** (NEW FILE)
- Beautiful login page with purple gradient
- Email and password inputs
- Error message display
- Calls `window.firebaseAuth.login()` on submit
- Shows restricted access notice

### 3. **main.js**
- Loads `login.html` on app start
- Added IPC handlers for auth:
  - `firebase:login` - Handles login and loads dashboard on success
  - `firebase:logout` - Handles logout and returns to login page
  - `firebase:getCurrentUser` - Returns current user
  - `firebase:isAuthenticated` - Returns auth status
- Created helper functions:
  - `loadLoginPage()` - Loads login screen
  - `loadDashboard()` - Loads main dashboard

### 4. **preload.js**
- Added `firebaseAuth` API exposed to renderer:
  - `login(email, password)`
  - `logout()`
  - `getCurrentUser()`
  - `isAuthenticated()`

### 5. **navigation.js**
- Updated logout links to use Firebase Auth
- Sidebar logout button now calls `window.firebaseAuth.logout()`
- Settings page logout button also updated

---

## 🚀 How to Set Up the Admin Account

### Step 1: Enable Firebase Authentication
1. Go to Firebase Console: https://console.firebase.google.com/
2. Select your project: `mobile-e4ddd`
3. Navigate to **Authentication** → **Sign-in method**
4. Enable **Email/Password** authentication

### Step 2: Create the Admin User
1. Go to **Authentication** → **Users** tab
2. Click **Add user**
3. Enter:
   - **Email**: `admin@nine27pharmacy.com`
   - **Password**: (Choose a strong password)
4. Click **Add user**

### Step 3: Test the Login
1. Run the desktop app: `npm start`
2. Login page should appear
3. Try logging in with:
   - ✅ Email: `admin@nine27pharmacy.com` + correct password → SUCCESS
   - ❌ Any other email → REJECTED

---

## 🔑 Changing the Admin Email

If you want to change which email can access the desktop:

1. Open `firebase-bridge.js`
2. Find line ~41:
```javascript
const ALLOWED_ADMIN_EMAIL = 'admin@nine27pharmacy.com';
```
3. Change to your desired email:
```javascript
const ALLOWED_ADMIN_EMAIL = 'your-new-admin@email.com';
```
4. Make sure that email exists in Firebase Authentication
5. Restart the app

---

## 🎯 User Experience

### Login Screen
- Clean, modern purple gradient design
- Email and password fields
- Error messages for invalid attempts
- "Restricted Access" notice

### Dashboard Access
- Only accessible after successful login
- All Firebase data operations work normally
- Logout button in sidebar and settings page

### Logout
- Click logout → Confirmation dialog appears
- Confirm → Firebase sign out → Returns to login page

---

## ⚠️ Important Notes

1. **Internet Connection Required**: Firebase Authentication needs internet
2. **Single Admin Only**: System is designed for ONE admin user
3. **No Registration**: Users cannot register themselves
4. **Password Reset**: Must be done through Firebase Console
5. **Session Persistence**: User stays logged in until explicit logout

---

## 🐛 Troubleshooting

### "Access denied" error even with correct email
- Check if email in `firebase-bridge.js` exactly matches what you're typing
- Email comparison is case-sensitive

### Login button does nothing
- Open DevTools (Ctrl+Shift+I)
- Check console for errors
- Verify Firebase is initialized

### "User not found" error
- Admin user not created in Firebase Console
- Go to Firebase → Authentication → Add user

### Cannot connect to Firebase
- Check internet connection
- Verify Firebase config in `firebase-bridge.js` is correct

---

## 📞 Admin Email
**Default Admin**: `admin@nine27pharmacy.com`

Make sure this account is created in Firebase Authentication before running the app!
