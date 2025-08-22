import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

interface WaitlistEmailProps {
  userEmail: string;
  userName?: string;
  timestamp: string;
}

export const WaitlistEmail = ({
  userEmail,
  userName,
  timestamp,
}: WaitlistEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>New Faris Academy waitlist signup from {userName || userEmail}</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <div style={logoContainer}>
              <div style={logo}>
                <span style={logoText}>FA</span>
              </div>
              <Heading style={title}>FARIS ACADEMY</Heading>
            </div>
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Heading style={h1}>🚀 New Waitlist Signup!</Heading>
            
            <Text style={text}>
              Great news! Someone just joined the Faris Academy waitlist.
            </Text>

            {/* User Details Card */}
            <Section style={userCard}>
              <Heading style={h2}>User Details</Heading>
              
              <div style={detailRow}>
                <Text style={label}>Email:</Text>
                <Text style={value}>{userEmail}</Text>
              </div>
              
              {userName && (
                <div style={detailRow}>
                  <Text style={label}>Name:</Text>
                  <Text style={value}>{userName}</Text>
                </div>
              )}
              
              <div style={detailRow}>
                <Text style={label}>Signed up:</Text>
                <Text style={value}>{timestamp}</Text>
              </div>
            </Section>

            {/* Course Interest */}
            <Section style={courseSection}>
              <Heading style={h2}>🎯 They&apos;re interested in:</Heading>
              <ul style={courseList}>
                <li style={courseItem}>🤖 Computer Vision</li>
                <li style={courseItem}>🧠 Large Language Models</li>
                <li style={courseItem}>🎵 Audio Generation</li>
                <li style={courseItem}>⚙️ End-to-End ML Systems</li>
              </ul>
            </Section>

            {/* Call to Action */}
            <Section style={ctaSection}>
              <Text style={text}>
                Consider sending them a welcome email or adding them to your email marketing list!
              </Text>
              
              <Button style={button} href={`mailto:${userEmail}`}>
                Reply to {userName || 'User'}
              </Button>
            </Section>
          </Section>

          {/* Footer */}
          <Hr style={hr} />
          <Section style={footer}>
            <Text style={footerText}>
              This email was sent from the Faris Academy waitlist form.
            </Text>
            <Text style={footerText}>
              Visit{' '}
              <Link href="https://fhijazi.com" style={link}>
                fhijazi.com
              </Link>{' '}
              to learn more about Faris.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default WaitlistEmail;

// Styles
const main = {
  backgroundColor: '#000000',
  fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: '#000000',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
};

const header = {
  padding: '32px 24px',
  textAlign: 'center' as const,
};

const logoContainer = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column' as const,
  gap: '16px',
};

const logo = {
  width: '64px',
  height: '64px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto',
};

const logoText = {
  color: '#ffffff',
  fontSize: '24px',
  fontWeight: 'bold',
};

const title = {
  color: '#ffffff',
  fontSize: '24px',
  fontWeight: 'bold',
  letterSpacing: '2px',
  margin: '0',
};

const content = {
  padding: '0 24px',
};

const h1 = {
  color: '#ffffff',
  fontSize: '32px',
  fontWeight: 'bold',
  textAlign: 'center' as const,
  margin: '40px 0 32px',
};

const h2 = {
  color: '#ffffff',
  fontSize: '20px',
  fontWeight: '600',
  margin: '24px 0 16px',
};

const text = {
  color: '#e5e5e5',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '16px 0',
};

const userCard = {
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  padding: '24px',
  margin: '32px 0',
};

const detailRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '12px',
};

const label = {
  color: '#9ca3af',
  fontSize: '14px',
  fontWeight: '500',
  margin: '0',
};

const value = {
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  margin: '0',
};

const courseSection = {
  backgroundColor: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '12px',
  padding: '24px',
  margin: '32px 0',
};

const courseList = {
  listStyle: 'none',
  padding: '0',
  margin: '0',
};

const courseItem = {
  color: '#e5e5e5',
  fontSize: '16px',
  marginBottom: '8px',
  padding: '8px 0',
};

const ctaSection = {
  textAlign: 'center' as const,
  margin: '40px 0',
};

const button = {
  backgroundColor: '#ffffff',
  color: '#000000',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '12px 24px',
  borderRadius: '8px',
  margin: '16px 0',
};

const hr = {
  borderColor: 'rgba(255, 255, 255, 0.1)',
  margin: '32px 0',
};

const footer = {
  textAlign: 'center' as const,
  padding: '0 24px',
};

const footerText = {
  color: '#9ca3af',
  fontSize: '14px',
  margin: '8px 0',
};

const link = {
  color: '#ffffff',
  textDecoration: 'underline',
};