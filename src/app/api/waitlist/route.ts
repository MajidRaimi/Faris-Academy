import { NextRequest, NextResponse } from 'next/server';
import { render } from '@react-email/render';
import WaitlistEmail from '@/emails/WaitlistEmail';
import { sendEmail, FARIS_EMAIL } from '@/lib/nodemailer';

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const { name, email } = body;

    // Validate required fields
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create timestamp
    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Riyadh',
      dateStyle: 'full',
      timeStyle: 'short',
    });

    // Render the email template
    const emailHtml = await render(
      WaitlistEmail({
        userEmail: email,
        userName: name || undefined,
        timestamp,
      })
    );

    // Send email to Faris
    const emailResult = await sendEmail({
      to: FARIS_EMAIL,
      subject: `🚀 New Faris Academy Waitlist Signup - ${name || email}`,
      html: emailHtml,
      from: process.env.EMAIL_FROM || 'noreply@farisacademy.com',
    });

    if (!emailResult.success) {
      console.error('Failed to send email:', emailResult.error);
      return NextResponse.json(
        { error: 'Failed to send notification email' },
        { status: 500 }
      );
    }

    // Optional: Log to console for debugging
    console.log('New waitlist signup:', {
      name,
      email,
      timestamp,
      messageId: emailResult.messageId,
    });

    // Optional: Save to database here if you want to store the waitlist
    // await saveToDatabase({ name, email, timestamp });

    // Send success response
    return NextResponse.json({
      success: true,
      message: 'Successfully joined the waitlist!',
      data: {
        email,
        name: name || null,
        timestamp,
      },
    });
  } catch (error) {
    console.error('Error processing waitlist signup:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Optional: Handle GET requests to return waitlist info or stats
export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Faris Academy Waitlist API',
    endpoints: {
      POST: '/api/waitlist - Join the waitlist',
    },
    version: '1.0.0',
  });
}