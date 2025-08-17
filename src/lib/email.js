import nodemailer from 'nodemailer';

// Gmail transporter configuration using environment variables
function createGmailTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

// Alternative SMTP configuration (backup method)
function createGmailTransporterSMTP() {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

export async function sendSummaryEmail(recipients, summary, meetingTitle = 'Meeting Summary') {
  try {
    // Create transporter directly in the function to avoid naming issues
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
    
    const mailOptions = {
      from: `"AI Meeting Summarizer" <${process.env.GMAIL_USER}>`,
      to: recipients.join(', '),
      subject: `${meetingTitle} - AI Generated Summary`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f9fafb; padding: 20px;">
          <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 24px;">🤖 AI Meeting Summary</h1>
            </div>
            
            <div style="padding: 30px;">
              <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px; margin-top: 0;">
                ${meetingTitle}
              </h2>
              
              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4F46E5;">
                <div style="white-space: pre-wrap; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; margin: 0; color: #333;">${summary}</div>
              </div>
              
              <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p style="color: #666; font-size: 12px; margin: 0;">
                  📧 This summary was generated using AI • <strong>Generated on:</strong> ${new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                <p style="color: #9ca3af; font-size: 11px; margin: 10px 0 0 0;">
                  Powered by AI Meeting Summarizer • Built for efficient team communication
                </p>
              </div>
            </div>
          </div>
        </div>
      `,
      text: `${meetingTitle}\n\n${summary}\n\nThis summary was generated using AI.\nGenerated on: ${new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })}`
    };

    console.log('Attempting to send email to:', recipients);
    console.log('Using email:', process.env.GMAIL_USER);

    const info = await transporter.sendMail(mailOptions);

    console.log('Email sent successfully:', info.messageId);

    // For Gmail, we don't get preview URLs like Ethereal, but we can still return success
    return { 
      success: true, 
      messageId: info.messageId,
      response: info.response,
      previewURL: null // Gmail doesn't provide preview URLs
    };
    
  } catch (error) {
    console.error('Email send error:', error);
    
    // Enhanced error handling for different Gmail issues
    if (error.code === 'EAUTH' || error.responseCode === 535) {
      throw new Error('Gmail authentication failed. Please verify your App Password is correct and 2FA is enabled.');
    } else if (error.code === 'ENOTFOUND') {
      throw new Error('Network error. Please check your internet connection.');
    } else if (error.code === 'ECONNECTION' || error.code === 'ETIMEDOUT') {
      throw new Error('Connection to Gmail servers failed. Please try again.');
    } else if (error.responseCode === 550) {
      throw new Error('Email delivery failed. Please check recipient addresses.');
    } else if (error.responseCode === 552) {
      throw new Error('Email too large. Please reduce the summary length.');
    } else {
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }
}

// Test function to verify email setup
export async function testEmailConnection() {
  try {
    // Create transporter directly to avoid naming issues
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
    
    console.log('Testing Gmail connection...');
    console.log('Using credentials:', {
      user: process.env.GMAIL_USER,
      hasPassword: !!process.env.GMAIL_APP_PASSWORD
    });

    await transporter.verify();
    console.log('✅ Gmail connection successful!');
    return { success: true, message: 'Gmail connection verified' };
  } catch (error) {
    console.error('❌ Gmail connection failed:', error);
    return { 
      success: false, 
      error: error.message,
      code: error.code,
      responseCode: error.responseCode
    };
  }
}

// Helper function for testing - sends a quick test email
export async function sendTestEmail(testRecipient) {
  return await sendSummaryEmail(
    [testRecipient],
    'This is a test email from your AI Meeting Summarizer.\n\nIf you received this, your email configuration is working correctly!\n\nKey features:\n• AI-powered meeting summaries\n• Beautiful HTML email templates\n• Secure Gmail integration\n• Easy recipient management',
    'Test Email - AI Meeting Summarizer Setup'
  );
}