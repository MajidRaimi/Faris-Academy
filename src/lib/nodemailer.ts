/* eslint-disable */
import nodemailer from 'nodemailer';
// Email configuration
export const emailConfig = {
  // Gmail SMTP configuration
  gmail: {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.GMAIL_USER, // Your Gmail address
      pass: process.env.GMAIL_APP_PASSWORD, // Your Gmail App Password
    },
  },
  
  // Alternative: Outlook/Hotmail SMTP
  outlook: {
    host: 'smtp-mail.outlook.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.OUTLOOK_USER,
      pass: process.env.OUTLOOK_PASSWORD,
    },
  },
  
  // Alternative: Custom SMTP (e.g., from hosting provider)
  custom: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    requireTLS: true, // Force TLS
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    tls: {
      // Don't fail on invalid certificates
      rejectUnauthorized: false,
      // Allow legacy servers
      ciphers: 'SSLv3',
    },
    connectionTimeout: 60000, // 60 seconds
    greetingTimeout: 30000, // 30 seconds
    socketTimeout: 60000, // 60 seconds
  },
};

// Create transporter function
export const createTransporter = () => {
  // Choose which email service to use based on environment variables
  let config;
  
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    config = emailConfig.gmail;
  } else if (process.env.OUTLOOK_USER && process.env.OUTLOOK_PASSWORD) {
    config = emailConfig.outlook;
  } else if (process.env.SMTP_HOST) {
    config = emailConfig.custom;
  } else {
    throw new Error('No email configuration found. Please set up environment variables for email service.');
  }

  return nodemailer.createTransport(config);
};

// Send email function
export const sendEmail = async (options: {
  to: string;
  subject: string;
  html: string;
  from?: string;
}) => {
  try {
    console.log('🔧 Creating email transporter...');
    const transporter = createTransporter();
    
    console.log('📧 Email configuration:', {
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: process.env.SMTP_SECURE,
      user: process.env.SMTP_USER,
      from: options.from || process.env.EMAIL_FROM,
      to: options.to,
    });
    
    // Verify connection configuration
    console.log('🔍 Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified successfully');
    
    console.log('📤 Sending email...');
    const info = await transporter.sendMail({
      from: options.from || process.env.EMAIL_FROM || 'noreply@farisacademy.com',
      to: options.to,
      subject: options.subject,
      html: options.html,
    });

    console.log('✅ Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error: any) {
    console.error('❌ Error sending email:', {
      message: error.message,
      code: error.code,
      command: error.command,
      stack: error.stack,
    });
    return { success: false, error: error.message };
  }
};

// Default recipient (Faris)
export const FARIS_EMAIL = process.env.FARIS_EMAIL || 'theeFaris@gmail.com';