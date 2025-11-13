# 🚀 Quick Start Guide - SMTP Email Setup

## ⚡ 5-Minute Setup

Follow these steps to get the prescription email system running:

---

## Step 1: Install Nodemailer

```bash
cd c:\Projects\capstone\desktop
npm install nodemailer
```

**Expected output:**
```
added 1 package
```

---

## Step 2: Get Gmail App Password

### 2.1 Enable 2-Factor Authentication

1. Go to: https://myaccount.google.com/security
2. Click on "2-Step Verification"
3. Follow the setup wizard
4. Verify with your phone

### 2.2 Generate App Password

1. Go to: https://myaccount.google.com/apppasswords
2. Sign in if prompted
3. Select app: **Mail**
4. Select device: **Windows Computer**
5. Click **Generate**
6. **Copy the 16-character password** (shown like: `abcd efgh ijkl mnop`)

⚠️ **Important:** Save this password immediately. You won't be able to see it again!

---

## Step 3: Update Email Configuration

1. Open file: `c:\Projects\capstone\desktop\email-service.js`

2. Find this section (around line 7):

```javascript
const SMTP_CONFIG = {
  service: 'gmail',
  auth: {
    user: 'nine27pharmacy@gmail.com',    // Replace with your email
    pass: 'your-app-password-here'        // Replace with app password
  }
};
```

3. Replace with your credentials:

```javascript
const SMTP_CONFIG = {
  service: 'gmail',
  auth: {
    user: 'your-pharmacy-email@gmail.com',
    pass: 'abcd efgh ijkl mnop'  // Your 16-char app password
  }
};
```

4. **Save the file** (Ctrl + S)

---

## Step 4: Start Desktop App

```bash
npm start
```

**Check console for:**
```
✅ Firebase initialized successfully
📧 Email service initialized successfully
```

If you see these messages, you're ready! ✅

---

## Step 5: Test the System

### Test 1: Upload Prescription

1. Use mobile app or website to upload a test prescription
2. Check desktop admin - should appear instantly

### Test 2: Verify & Send Email

1. In desktop, click **Verify** button
2. Status changes to "verified"
3. Click **Send Email** button
4. Check email inbox - should receive verification email

### Test 3: Real-time Sync

1. Make changes in desktop admin
2. Check website view (`prescriptions-view.html`)
3. Should update instantly without refresh

---

## ✅ Success Indicators

You'll know it's working when:

- ✅ Console shows "Email service initialized successfully"
- ✅ Prescriptions appear in desktop instantly after upload
- ✅ "Send Email" button appears after verify/decline
- ✅ Email arrives in user's inbox
- ✅ "Email Sent ✅" badge appears after sending
- ✅ Website updates without page refresh

---

## 🚨 Common Issues

### Issue 1: "Invalid login" error

**Symptoms:**
```
❌ Error: Invalid login: 535-5.7.8 Username and Password not accepted
```

**Fix:**
1. Verify you copied the app password correctly (16 characters)
2. Make sure 2FA is enabled on Gmail
3. Try generating a new app password
4. Remove any spaces from the password in code

---

### Issue 2: "Connection timeout"

**Symptoms:**
```
❌ Error: Connection timeout
```

**Fix:**
1. Check your internet connection
2. Try again in a few minutes
3. Check if your firewall blocks SMTP ports (587, 465)

---

### Issue 3: Email not received

**Symptoms:**
- No error messages
- Email not in inbox

**Check:**
1. ✅ Spam/Junk folder
2. ✅ Promotions tab (Gmail)
3. ✅ Email address is correct in prescription data
4. ✅ Console shows "Email sent successfully"

---

## 📧 Test Email Manually

Want to test SMTP without the full app? Add this test function:

```javascript
// In navigation.js, add a test button in prescriptions page
<button onclick="testEmail()">🧪 Test Email</button>

// Add this function
async function testEmail() {
  try {
    const result = await window.emailAPI.sendTestEmail('your-email@gmail.com');
    if (result.success) {
      alert('✅ Test email sent! Check your inbox.');
    } else {
      alert('❌ Failed: ' + result.error);
    }
  } catch (error) {
    alert('❌ Error: ' + error.message);
  }
}
```

---

## 🎯 Quick Commands Reference

```bash
# Install dependencies
npm install nodemailer

# Start desktop app
npm start

# Open website view
start c:\Projects\capstone\website\prescriptions-view.html
```

---

## 📱 Button Flow Quick Reference

### Pending Status
```
[👁️ View] [✅ Verify] [❌ Decline]
```

### After Verify (email not sent)
```
[👁️ View] [📧 Send Email] [🖨️ Print]
```

### After Verify (email sent)
```
[👁️ View] ✅ Email Sent [🔄 Process] [🖨️ Print]
```

### After Decline (email not sent)
```
[👁️ View] [📧 Send Email] [🖨️ Print]
```

### After Decline (email sent)
```
[👁️ View] ✅ Email Sent [🖨️ Print]
```

---

## 🔄 Complete User Journey

```
1. User uploads prescription (Mobile/Website)
   ↓
2. Admin sees it INSTANTLY (Desktop)
   ↓
3. Admin clicks "Verify"
   ↓
4. Status → "verified" (All platforms update)
   ↓
5. Admin clicks "Send Email"
   ↓
6. Email sent via Gmail SMTP
   ↓
7. User receives beautiful HTML email
   ↓
8. "Email Sent ✅" appears everywhere
   ↓
9. User can now order medicines
```

**Total time: ~30 seconds from upload to email delivery!**

---

## 📊 What Gets Updated in Real-time?

| Platform | What Updates | How Fast |
|----------|--------------|----------|
| Desktop Admin | Status, buttons, email badge | Instant |
| Website View | Status, email status, counts | Instant |
| Mobile App | Status, notifications | Instant |
| User Email | Verification/Decline email | ~5 seconds |

---

## 🎉 You're Done!

Your prescription verification system is now:

✅ **Real-time** - Updates instantly across all platforms
✅ **Automated** - SMTP emails sent with one click
✅ **Professional** - Beautiful HTML email templates
✅ **Scalable** - Handles multiple prescriptions simultaneously
✅ **Reliable** - Built on Firebase + Nodemailer

---

## 📝 Next Steps

1. **Test with real prescriptions**
2. **Customize email templates** in `email-service.js`
3. **Add your pharmacy logo** to emails
4. **Update contact information** in email templates
5. **Monitor console logs** for any issues

---

## 🆘 Need Help?

**Console showing errors?**
- Check SMTP credentials
- Verify Firebase connection
- Look for specific error messages

**Emails not sending?**
- Confirm app password is correct
- Check spam folder
- Verify internet connection

**Real-time not working?**
- Check Firebase configuration
- Verify Firestore rules
- Ensure project IDs match

---

## ✨ Tips for Production

1. **Never commit passwords** to Git
2. **Use environment variables** for SMTP credentials
3. **Monitor email delivery** via console logs
4. **Keep Firebase rules secure**
5. **Test regularly** with different scenarios

---

**Your system is ready! Start verifying prescriptions and sending emails! 🚀**
