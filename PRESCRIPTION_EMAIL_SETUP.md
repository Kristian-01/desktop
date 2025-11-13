# 📧 Prescription Verification System with SMTP Email

## Complete Realtime System Implementation

This document outlines the complete prescription verification system with SMTP email integration between ElectronJS (Admin Desktop), Firebase, Website, and Mobile App.

---

## 🏗️ System Architecture

```
┌─────────────────┐
│  Mobile/Website │ ──► Upload Prescription
│     (User)      │
└────────┬────────┘
         │
         ▼
   ┌─────────────┐
   │  Firebase   │ ◄──► Real-time Sync
   │  Firestore  │
   └─────┬───────┘
         │
    ┌────┴────┬────────┬─────────┐
    ▼         ▼        ▼         ▼
┌────────┐ ┌──────┐ ┌──────┐ ┌──────┐
│Desktop │ │Website│ │Mobile│ │Email │
│ Admin  │ │ View │ │ App  │ │ SMTP │
└────────┘ └──────┘ └──────┘ └──────┘
```

---

## 📋 Firestore Schema

### Prescriptions Collection

```javascript
{
  "userId": "string",           // User ID from Firebase Auth
  "email": "user@gmail.com",   // User's email address
  "patientName": "John Doe",   // Patient name
  "imageUrl": "https://...",   // Prescription image URL
  "fileName": "prescription.jpg", // Original file name
  "status": "pending",         // pending | verified | declined | processed
  "source": "mobile",          // mobile | website
  "emailSent": false,          // Email sent flag
  "emailSentAt": "timestamp",  // When email was sent
  "submittedAt": "timestamp",  // When prescription was uploaded
  "processedBy": "Admin",      // Who processed it
  "processedAt": "timestamp",  // When it was processed
  "notes": "string",           // Admin notes (optional)
  "updatedAt": "timestamp"     // Last update time
}
```

### Status Flow

```
pending → verified → processed
    ↓
  declined
```

---

## 🔧 Setup Instructions

### 1. Install Dependencies

First, install required packages in the desktop app:

```bash
cd desktop
npm install nodemailer
```

### 2. Configure Gmail SMTP

#### Option A: Gmail App Password (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
   - Go to: https://myaccount.google.com/security
   - Enable "2-Step Verification"

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Click "Generate"
   - Copy the 16-character password (example: `abcd efgh ijkl mnop`)

3. **Update Configuration**
   - Open `desktop/email-service.js`
   - Replace credentials:

```javascript
const SMTP_CONFIG = {
  service: 'gmail',
  auth: {
    user: 'nine27pharmacy@gmail.com',  // Your pharmacy email
    pass: 'xxxx xxxx xxxx xxxx'        // Your 16-char app password
  }
};
```

#### Option B: Less Secure Apps (Not Recommended)

If you can't use app passwords:

1. Enable "Less secure app access"
2. Go to: https://myaccount.google.com/lesssecureapps
3. Turn it ON
4. Use your regular Gmail password in the config

**⚠️ Warning:** This is less secure. Use App Password method instead.

### 3. Test Email Configuration

Run the desktop app and check console for:

```
📧 Email service initialized successfully
✅ SMTP connection verified
```

If you see errors, verify your credentials and internet connection.

---

## 🖥️ Desktop Admin Workflow

### Upload Stage

When a user uploads a prescription from mobile/website:

```
┌──────────────────────────────────┐
│ Status: pending                  │
│ Actions: [✅ Verify] [❌ Decline]│
└──────────────────────────────────┘
```

### After Verification

Admin clicks "Verify":

```javascript
// Updates Firestore
{
  status: "verified",
  processedBy: "Admin",
  processedAt: timestamp
}
```

Button changes to:

```
┌────────────────────────────┐
│ Status: verified           │
│ Actions: [📧 Send Email]   │
└────────────────────────────┘
```

### After Email Sent

Admin clicks "Send Email":

```javascript
// 1. Sends SMTP email
// 2. Updates Firestore
{
  emailSent: true,
  emailSentAt: timestamp
}
```

Button changes to:

```
┌─────────────────────────────────────┐
│ Status: verified                    │
│ Display: ✅ Email Sent              │
│ Actions: [🔄 Process] [🖨️ Print]   │
└─────────────────────────────────────┘
```

### After Decline

Admin clicks "Decline":

```javascript
{
  status: "declined",
  notes: "Reason for decline",
  processedAt: timestamp
}
```

Button changes to:

```
┌────────────────────────────┐
│ Status: declined           │
│ Actions: [📧 Send Email]   │
└────────────────────────────┘
```

---

## 🌐 Website View-Only Page

### Features

- **Real-time Sync**: Auto-updates when Firestore changes
- **Read-only**: No ability to modify prescriptions
- **Filters**: View by status (all, pending, verified, declined, processed)
- **View Details**: Modal popup with full prescription info
- **Print**: Print prescription details

### Access URL

```
file:///c:/Projects/capstone/website/prescriptions-view.html
```

Or deploy to web server for remote access.

### Status Display

| Status | Email Sent | Display |
|--------|-----------|---------|
| pending | No | Pending ⏳ |
| verified | No | Verified ✅ (Not Sent) |
| verified | Yes | Verified ✅ (Sent ✅) |
| declined | No | Declined ❌ (Not Sent) |
| declined | Yes | Declined ❌ (Sent ✅) |
| processed | Any | Processed 🔄 |

---

## 📱 Mobile App Integration

The mobile app (Flutter) already has Firebase Firestore integration. It will automatically receive real-time updates.

### Status Display Logic

```dart
Widget buildStatusWidget(String status, bool emailSent) {
  if (status == 'pending') {
    return StatusBadge(
      text: 'Waiting for verification',
      color: Colors.orange,
      icon: Icons.hourglass_empty
    );
  }
  
  if (status == 'verified') {
    return StatusBadge(
      text: emailSent 
        ? 'Verified ✅ - Ready to order' 
        : 'Verified ✅ - Email pending',
      color: Colors.green,
      icon: Icons.check_circle
    );
  }
  
  if (status == 'declined' || status == 'cancelled') {
    return StatusBadge(
      text: 'Rejected - Please re-upload',
      color: Colors.red,
      icon: Icons.cancel
    );
  }
  
  if (status == 'processed') {
    return StatusBadge(
      text: 'Processed - Order placed',
      color: Colors.blue,
      icon: Icons.done_all
    );
  }
}
```

### Disable Cancel Button

Once verified, prevent user from canceling:

```dart
bool canCancelPrescription(String status) {
  return status == 'pending';
}
```

---

## 📧 Email Templates

### Verification Email

**Subject:** ✅ Prescription Verified - Nine27 Pharmacy

**Content:**
- Beautiful HTML email with gradient header
- Success badge
- Instructions to order via mobile app
- Call-to-action button
- Contact information

### Decline Email

**Subject:** ❌ Prescription Update - Nine27 Pharmacy

**Content:**
- Warning badge
- Common reasons for decline
- Instructions to re-upload
- Alternative options (visit pharmacy, call, email)
- Contact information

---

## 🔄 Real-time Sync Flow

### Scenario 1: User Uploads Prescription

```
1. User uploads on mobile/website
   ↓
2. Saved to Firestore (status: pending)
   ↓
3. Desktop admin sees it INSTANTLY (onSnapshot)
   ↓
4. Website sees it INSTANTLY (onSnapshot)
   ↓
5. User's mobile app shows "waiting" status
```

### Scenario 2: Admin Verifies Prescription

```
1. Admin clicks "Verify" in desktop
   ↓
2. Firestore updated (status: verified)
   ↓
3. Desktop UI updates INSTANTLY
   ↓
4. Website UI updates INSTANTLY
   ↓
5. Mobile app shows "Verified ✅" INSTANTLY
   ↓
6. Admin clicks "Send Email"
   ↓
7. SMTP email sent via Nodemailer
   ↓
8. Firestore updated (emailSent: true)
   ↓
9. All platforms update INSTANTLY
```

### Scenario 3: Admin Declines Prescription

```
1. Admin clicks "Decline" in desktop
   ↓
2. Prompt for reason
   ↓
3. Firestore updated (status: declined, notes: reason)
   ↓
4. All platforms update INSTANTLY
   ↓
5. Admin clicks "Send Email"
   ↓
6. Decline email sent via SMTP
   ↓
7. Firestore updated (emailSent: true)
   ↓
8. User receives email notification
```

---

## 🧪 Testing Checklist

### Email Service

- [ ] Gmail App Password generated
- [ ] Credentials configured in `email-service.js`
- [ ] Desktop app starts without SMTP errors
- [ ] Test email button works (if implemented)

### Desktop Admin

- [ ] Can see prescriptions in real-time
- [ ] "Verify" button changes to "Send Email"
- [ ] "Decline" button changes to "Send Email"
- [ ] Email sent successfully
- [ ] "Email Sent ✅" badge appears after sending
- [ ] "Process" button appears after email sent (for verified)

### Website View

- [ ] Open `prescriptions-view.html` in browser
- [ ] See "Real-time Connected" badge
- [ ] Prescriptions load automatically
- [ ] Filter buttons work (All, Pending, Verified, Declined)
- [ ] Count badges update correctly
- [ ] View details modal works
- [ ] Print function works
- [ ] Updates instantly when admin makes changes

### Mobile App

- [ ] Upload prescription from mobile
- [ ] See "pending" status immediately
- [ ] Receive "verified" status update in real-time
- [ ] Cannot cancel after verification
- [ ] Can order medicines after verification

### End-to-End Test

1. [ ] User uploads prescription (mobile/website)
2. [ ] Admin sees it instantly (desktop)
3. [ ] Website shows it instantly
4. [ ] Admin verifies prescription
5. [ ] All platforms update status instantly
6. [ ] Admin sends verification email
7. [ ] Email received successfully
8. [ ] User receives email in inbox
9. [ ] "Email Sent" badge appears on all platforms
10. [ ] User can proceed to order

---

## 🚨 Troubleshooting

### Email Not Sending

**Error:** `Invalid login: 535-5.7.8 Username and Password not accepted`

**Solution:**
- Verify Gmail App Password is correct (16 characters with spaces)
- Check if 2FA is enabled on Gmail account
- Try generating a new App Password
- Make sure email address is correct

**Error:** `Connection timeout`

**Solution:**
- Check internet connection
- Verify firewall allows SMTP (port 587 or 465)
- Try using different SMTP port in `email-service.js`

### Firestore Not Syncing

**Error:** Prescriptions not updating in real-time

**Solution:**
- Check Firebase configuration in all platforms
- Verify Firestore rules allow read/write
- Check browser console for Firebase errors
- Ensure internet connection is stable

### Website Not Loading

**Error:** `Cannot find module 'firebase/app'`

**Solution:**
- Open website via proper HTTP/HTTPS server
- Or use `file:///` protocol with CORS disabled
- Ensure Firebase SDK URLs are correct (version 9.23.0)

---

## 📊 Monitoring

### Console Logs

**Desktop Admin:**
```
📧 Email service initialized successfully
📡 Setting up real-time listener for prescriptions...
📋 Prescriptions updated: 5 prescriptions
📤 Sending verified email to: user@gmail.com...
✅ Email sent successfully!
📬 Message ID: <abc123@gmail.com>
```

**Website:**
```
📡 Setting up real-time Firestore listener...
📋 Prescriptions updated: 5
✅ Website prescription view initialized!
```

**Mobile App:**
```
📋 Prescription status updated: verified
🔔 Notification: Your prescription has been verified
```

---

## 🔐 Security Notes

1. **SMTP Credentials**: Never commit email passwords to Git
2. **App Password**: Store in environment variables in production
3. **Firestore Rules**: Ensure proper read/write permissions
4. **Email Content**: Do not include sensitive medical information
5. **Rate Limiting**: Consider implementing email rate limits

---

## 📝 Future Enhancements

- [ ] Email queue system for failed sends
- [ ] Email delivery tracking
- [ ] SMS notifications in addition to email
- [ ] Prescription image quality check (AI/ML)
- [ ] Automatic prescription text extraction (OCR)
- [ ] Multi-language email templates
- [ ] Admin dashboard for email analytics

---

## 📞 Support

For issues or questions:
- Email: nine27pharmacy@gmail.com
- Check console logs for detailed error messages
- Verify Firebase and SMTP configurations
- Test with a simple prescription first

---

## ✅ System Ready!

Your prescription verification system is now complete with:

✅ Real-time Firestore sync across all platforms
✅ SMTP email service with beautiful HTML templates
✅ Dynamic button states based on status and emailSent
✅ Desktop admin with full control
✅ Website view-only for monitoring
✅ Mobile app integration for users
✅ Instant updates without page refresh

**Start the desktop app and test the complete flow!**

```bash
cd desktop
npm start
```
