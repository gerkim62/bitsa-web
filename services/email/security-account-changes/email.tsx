import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Heading,
} from '@react-email/components';
import { SecurityAccountChangesInput } from '@/services/email/security-account-changes/types';
import { Footer } from '@/services/email/components/ui/footer';
import { app } from '@/shared/constants';

export default function SecurityAccountChangesEmail({
  changeType,
  details,
}: SecurityAccountChangesInput) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Heading style={logo}>
              {app.name}
            </Heading>
          </Section>

          {/* Content */}
          <Section style={content}>
            <Heading style={heading}>Account Security Update</Heading>

            <Text style={text}>
              There has been a security-related change to your {app.name} account.
            </Text>

            <Text style={detailsStyle}>
              <strong>Change Type:</strong> {changeType}<br />
              <strong>Details:</strong> {details}
            </Text>

            <Text style={text}>
              If you did not make this change, please secure your account immediately.
            </Text>

            <Button style={button} href={`${process.env.NEXT_PUBLIC_APP_URL}/my/profile`}>
              Review Account Security
            </Button>

            <Text style={footerText}>
              If you have any concerns, please contact support.
            </Text>
          </Section>

          {/* Footer */}
          <Footer />
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: '#FAF7F5',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  padding: '10px',
};

const container = {
  margin: '40px auto',
  maxWidth: '600px',
  backgroundColor: '#FFFFFF',
  borderRadius: '12px',
  overflow: 'hidden',
};

const header = {
  backgroundColor: '#D97757',
  padding: '32px 40px',
  textAlign: 'center' as const,
};

const logo = {
  margin: '0',
  color: '#FFFFFF',
  fontSize: '28px',
  fontWeight: '600',
  lineHeight: '1',
};

const content = {
  padding: '40px',
};

const heading = {
  margin: '0 0 20px 0',
  color: '#1A1A1A',
  fontSize: '22px',
  fontWeight: '600',
  lineHeight: '1.3',
};

const text = {
  margin: '0 0 24px 0',
  color: '#525252',
  fontSize: '16px',
  lineHeight: '1.5',
};

const detailsStyle = {
  margin: '0 0 24px 0',
  padding: '16px',
  backgroundColor: '#FAF7F5',
  borderRadius: '8px',
  color: '#525252',
  fontSize: '14px',
  lineHeight: '1.5',
};

const button = {
  backgroundColor: '#D97757',
  color: '#FFFFFF',
  padding: '14px 40px',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'block',
  width: 'fit-content',
  margin: '0 auto 24px',
};

const footerText = {
  margin: '0',
  color: '#A3A3A3',
  fontSize: '13px',
  lineHeight: '1.5',
};
