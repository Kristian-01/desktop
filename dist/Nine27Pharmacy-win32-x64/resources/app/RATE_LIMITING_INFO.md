# 🔒 Rate Limiting - Login Security

## ✅ IMPLEMENTED: 5-Attempt Rate Limiting with Auto-Lockout

---

## 🛡️ How It Works

### **Rate Limiting Rules**
- **Maximum Attempts**: 5 failed login attempts
- **Lockout Duration**: 15 minutes
- **Warning Threshold**: Shows warning when 3 or fewer attempts remaining
- **Auto-Reset**: Lockout expires after 15 minutes automatically

---

## 📊 What Counts as Failed Attempt

1. ❌ **Wrong email** (not admin@nine27pharmacy.com)
2. ❌ **Wrong password** (even if email is correct)
3. ❌ **User not found** in Firebase
4. ✅ **Successful login** → Resets counter to 0

---

## 💡 User Experience

### **Attempt 1-2: Normal**
- User can login normally
- No warnings shown

### **Attempt 3: Warning Appears**
```
⚠️ Warning: 3 login attempts remaining before lockout
```
- Yellow warning box appears
- Still can attempt login

### **Attempt 4: More Urgent**
```
⚠️ Warning: 2 login attempts remaining before lockout
```

### **Attempt 5: Final Warning**
```
⚠️ Warning: 1 login attempt remaining before lockout
```

### **After 5 Failed Attempts: LOCKED**
```
🔒 Account locked for 15 minutes due to too many failed attempts
```
- Red lockout message appears
- Login button disabled: "Locked (15m)"
- Cannot attempt login during lockout
- Counter updates every 30 seconds: "Locked (14m)", "Locked (13m)", etc.

### **After 15 Minutes: Auto-Unlock**
- Lockout message disappears
- Login button enabled again
- Attempt counter resets to 0
- Can login normally again

---

## 🔍 Technical Details

### **Files Modified**

1. **firebase-bridge.js** (Lines 43-121)
   - Added `loginAttempts` object to track attempts
   - Modified `login()` function with rate limiting logic
   - Added `getLoginAttemptsInfo()` function

2. **main.js** (Lines 481-489)
   - Added IPC handler for `getLoginAttemptsInfo`

3. **preload.js** (Lines 569-580)
   - Exposed `getLoginAttemptsInfo()` to renderer

4. **login.html**
   - Added warning and lockout UI elements
   - Added auto-check every 30 seconds
   - Shows remaining attempts dynamically

---

## 📋 Rate Limiting Object Structure

```javascript
const loginAttempts = {
  count: 0,                           // Current failed attempts
  lockoutUntil: null,                 // Timestamp when lockout ends
  maxAttempts: 5,                     // Maximum allowed attempts
  lockoutDuration: 15 * 60 * 1000     // 15 minutes in milliseconds
};
```

---

## 🎯 Security Benefits

✅ **Prevents Brute Force Attacks**
- Limits password guessing attempts
- 15-minute cooldown deters automated attacks

✅ **User-Friendly**
- Clear warnings before lockout
- Shows remaining time during lockout
- Auto-recovery after timeout

✅ **No Permanent Block**
- Lockout is temporary (15 minutes)
- Auto-resets, no admin intervention needed

✅ **Real-Time Updates**
- UI updates every 30 seconds
- User always knows their status

---

## ⚙️ Customization

### Change Maximum Attempts
**File**: `firebase-bridge.js` (Line 47)
```javascript
maxAttempts: 5,  // Change to desired number (e.g., 3, 7, 10)
```

### Change Lockout Duration
**File**: `firebase-bridge.js` (Line 48)
```javascript
lockoutDuration: 15 * 60 * 1000  // Change minutes (e.g., 5, 30, 60)
```
Examples:
- `5 * 60 * 1000` = 5 minutes
- `30 * 60 * 1000` = 30 minutes
- `60 * 60 * 1000` = 1 hour

### Change Warning Threshold
**File**: `login.html` (Line 229)
```javascript
if (remaining <= 3 && remaining > 0)  // Shows warning at 3 or less attempts
```

---

## 🧪 Testing Rate Limiting

### **Test Scenario 1: Multiple Wrong Passwords**
1. Enter admin email: `admin@nine27pharmacy.com`
2. Enter wrong password 5 times
3. After 5th attempt → Should show lockout message
4. Login button should be disabled
5. Wait 15 minutes → Should auto-unlock

### **Test Scenario 2: Wrong Email**
1. Enter wrong email (not admin)
2. Try 5 times
3. Should lock after 5 attempts
4. Same lockout behavior

### **Test Scenario 3: Success Resets Counter**
1. Fail 3 times (warning appears)
2. Login successfully with correct credentials
3. Counter resets to 0
4. Can fail 5 more times before lockout

### **Test Scenario 4: Auto-Unlock**
1. Get locked out
2. Wait 15 minutes
3. Page should update automatically
4. Login button should re-enable
5. Can login normally again

---

## 🐛 Troubleshooting

### Lockout persists after 15 minutes
- Refresh the page manually
- Check system time is correct
- Restart the desktop app

### Counter not resetting
- Close and restart the app
- Counter is in-memory, resets on app restart

### Warning not showing
- Check browser console for errors
- Verify `window.firebaseAuth.getLoginAttemptsInfo()` works

---

## 📊 Logging

Rate limiting events are logged in the console:

```
⚠️ Failed attempt 1/5: Unauthorized email
⚠️ Failed attempt 2/5: Invalid credentials
🔒 Account locked for 15 minutes due to too many failed attempts
🔓 Lockout period expired. Attempts reset.
```

Check DevTools console (Ctrl+Shift+I) to see detailed logs.

---

## 🎯 Summary

- ✅ **5 attempts** before lockout
- ✅ **15 minutes** lockout duration
- ✅ **Real-time warnings** when attempts running low
- ✅ **Auto-unlock** after timeout
- ✅ **Counter resets** on successful login
- ✅ **User-friendly UI** with clear messages

**Your desktop app is now protected against brute force login attacks!** 🛡️
