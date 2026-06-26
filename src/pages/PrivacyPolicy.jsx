import LegalPage from '../components/common/LegalPage'

export default function PrivacyPolicy() {
  const sections = [
    {
      heading: '1. Information We Collect',
      body: 'TresPero collects information to provide better services to all of our users. This includes:\n\n' +
            '• Account Credentials: When registering, you provide your name, email address, and account preferences. This is used to personalize your desktop app settings.\n' +
            '• Connected Broker API Keys: To allow trade execution from the desktop dashboard, you may input API keys or tokens for platforms like Vantage. These keys are heavily encrypted and stored securely.\n' +
            '• Analytical Usage Data: We compile anonymous crash reports, system hardware profiles (RAM, CPU architecture), and performance indicators to help debug native application releases.\n' +
            '• Session Information: Local cookies and device tokens are utilized to keep you securely authenticated.'
    },
    {
      heading: '2. How We Use Your Information',
      body: 'We utilize your collected data strictly for operational purposes, including:\n\n' +
            '• Operating the main desktop signals dashboard and calculating exact position lot sizes.\n' +
            '• Delivering real-time system consensus updates and sending instant sound/browser alerts.\n' +
            '• Improving client performance, fixing application bugs, and upgrading safety firewalls.\n' +
            '• Communicating critical security alerts, DPA adjustments, or major software updates.'
    },
    {
      heading: '3. Data Security and Encryption',
      body: 'We are committed to securing your private details and trading information:\n\n' +
            '• All connected API broker keys are encrypted at rest using bank-grade AES-256 standards.\n' +
            '• All client-to-server data transmission is forced through encrypted Secure Sockets Layer (SSL/TLS) tunnels.\n' +
            '• We enforce strict database isolation, zero-trust server access, and regular automatic threat sweeps to safeguard against breaches.'
    },
    {
      heading: '4. Third-Party Sharing Policies',
      body: 'TresPero respects your privacy. We hold a strict no-sale policy on user data:\n\n' +
            '• We do not sell, trade, or rent personal identities or usage data to third-party marketing companies.\n' +
            '• Information is shared only with verified infrastructure providers (such as hosting nodes) necessary to deliver server-side signal calculations.\n' +
            '• We may share details if required by legal authorities to comply with local financial laws or protect client safety.'
    },
    {
      heading: '5. GDPR & CCPA Rights',
      body: 'Under GDPR and CCPA regulations, you hold full authority over your data:\n\n' +
            '• The right to access: You can request a copy of all personal credentials we store.\n' +
            '• The right to erase: You may delete your account and clear all remote database entries instantly.\n' +
            '• The right to portability: You can export your configuration profiles and alert history at any time.'
    }
  ]

  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="June 25, 2026"
      sections={sections}
    />
  )
}
