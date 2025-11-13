// Email Service - SMTP with Nodemailer
const nodemailer = require('nodemailer');

// SMTP Configuration
// NOTE: Update these with your actual Gmail credentials
const SMTP_CONFIG = {
  service: 'gmail',
  auth: {
    user: 'avenido.kristian0@gmail.com', // Replace with your pharmacy email
    pass: 'ddjc hfrc bdmv lhoy'     // Replace with Gmail App Password (not regular password)
  }
};

// Create reusable transporter
let transporter = null;

/**
 * Initialize email transporter
 * Call this once at app startup
 */
function initializeEmailService() {
  try {
    transporter = nodemailer.createTransport(SMTP_CONFIG);
    console.log('📧 Email service initialized successfully');
    return { success: true };
  } catch (error) {
    console.error('❌ Error initializing email service:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Verify SMTP connection
 * Use this to test if email credentials are correct
 */
async function verifyEmailConnection() {
  try {
    if (!transporter) {
      initializeEmailService();
    }
    await transporter.verify();
    console.log('✅ SMTP connection verified');
    return { success: true, message: 'SMTP connection verified' };
  } catch (error) {
    console.error('❌ SMTP verification failed:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Send prescription verification email
 * @param {string} recipientEmail - User's email address
 * @param {string} patientName - Name of the patient
 * @param {string} status - 'verified' or 'cancelled'
 * @returns {Promise<object>} - Result with success status
 */
async function sendPrescriptionEmail(recipientEmail, patientName, status) {
  try {
    if (!transporter) {
      initializeEmailService();
    }

    let subject, htmlContent, textContent;

    if (status === 'verified') {
      subject = '✅ Prescription Verified - Nine27 Pharmacy';
      htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .success-badge { background: #4CAF50; color: white; padding: 10px 20px; border-radius: 25px; display: inline-block; font-weight: bold; }
            .message-box { background: white; border-left: 4px solid #4CAF50; padding: 20px; margin: 20px 0; border-radius: 5px; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏥 Nine27 Pharmacy</h1>
              <p>Your Trusted Healthcare Partner</p>
            </div>
            <div class="content">
              <div class="success-badge">✅ VERIFIED</div>
              <h2>Hello ${patientName || 'Valued Customer'},</h2>
              
              <div class="message-box">
                <p style="font-size: 16px; margin: 0;">
                  <strong>Your prescription is verified and available in our pharmacy.</strong><br><br>
                  If you want to order, download our mobile app.
                </p>
              </div>
              
              <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                <strong>Need help?</strong><br>
                Contact us at nine27pharmacy@gmail.com or visit our pharmacy.
              </p>
            </div>
            <div class="footer">
              <p>© 2025 Nine27 Pharmacy. All rights reserved.</p>
              <p>This is an automated message. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
        </html>
      `;
      textContent = `
Hello ${patientName || 'Valued Customer'},

Your prescription is verified and available in our pharmacy.

If you want to order, download our mobile app.

Need help? Contact us at nine27pharmacy@gmail.com or visit our pharmacy.

---
© 2025 Nine27 Pharmacy. All rights reserved.
This is an automated message. Please do not reply to this email.
      `;
    } else if (status === 'cancelled' || status === 'declined') {
      subject = '❌ Prescription Update - Nine27 Pharmacy';
      htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .warning-badge { background: #dc3545; color: white; padding: 10px 20px; border-radius: 25px; display: inline-block; font-weight: bold; }
            .message-box { background: white; border-left: 4px solid #dc3545; padding: 20px; margin: 20px 0; border-radius: 5px; }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏥 Nine27 Pharmacy</h1>
              <p>Your Trusted Healthcare Partner</p>
            </div>
            <div class="content">
              <div class="warning-badge">❌ DECLINED</div>
              <h2>Hello ${patientName || 'Valued Customer'},</h2>
              
              <div class="message-box">
                <p style="font-size: 16px; margin: 0;">
                  <strong>We declined your prescription.</strong><br><br>
                  Please contact us for more information or submit a new prescription with clear details.
                </p>
              </div>
              
              <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                <strong>Need help?</strong><br>
                Contact us at nine27pharmacy@gmail.com or visit our pharmacy.
              </p>
            </div>
            <div class="footer">
              <p>© 2025 Nine27 Pharmacy. All rights reserved.</p>
              <p>This is an automated message. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
        </html>
      `;
      textContent = `
Hello ${patientName || 'Valued Customer'},

We declined your prescription.

Please contact us for more information or submit a new prescription with clear details.

Need help? Contact us at nine27pharmacy@gmail.com or visit our pharmacy.

---
© 2025 Nine27 Pharmacy. All rights reserved.
This is an automated message. Please do not reply to this email.
      `;
    } else {
      throw new Error('Invalid status. Must be "verified" or "cancelled"');
    }

    const mailOptions = {
      from: `"Nine27 Pharmacy" <${SMTP_CONFIG.auth.user}>`,
      to: recipientEmail,
      subject: subject,
      text: textContent,
      html: htmlContent
    };

    console.log(`📤 Sending ${status} email to: ${recipientEmail}`);
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ Email sent successfully!');
    console.log('📬 Message ID:', info.messageId);
    
    return {
      success: true,
      messageId: info.messageId,
      recipient: recipientEmail,
      status: status
    };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send test email to verify SMTP configuration
 */
async function sendTestEmail(recipientEmail) {
  try {
    if (!transporter) {
      initializeEmailService();
    }

    const mailOptions = {
      from: `"Nine27 Pharmacy" <${SMTP_CONFIG.auth.user}>`,
      to: recipientEmail,
      subject: '🧪 Test Email - Nine27 Pharmacy',
      text: 'This is a test email from Nine27 Pharmacy SMTP service. If you received this, your email configuration is working correctly!',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #007bff;">🧪 Test Email</h2>
          <p>This is a test email from <strong>Nine27 Pharmacy</strong> SMTP service.</p>
          <p style="background: #d4edda; border-left: 4px solid #28a745; padding: 15px; margin: 20px 0;">
            ✅ If you received this, your email configuration is working correctly!
          </p>
          <p style="color: #666; font-size: 12px; margin-top: 30px;">
            © 2025 Nine27 Pharmacy. All rights reserved.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Test email sent:', info.messageId);
    
    return {
      success: true,
      messageId: info.messageId,
      message: 'Test email sent successfully'
    };
  } catch (error) {
    console.error('❌ Error sending test email:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = {
  initializeEmailService,
  verifyEmailConnection,
  sendPrescriptionEmail,
  sendTestEmail
};
