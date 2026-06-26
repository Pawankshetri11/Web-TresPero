import LegalPage from '../components/common/LegalPage'

export default function TermsOfService() {
  const sections = [
    {
      heading: '1. Acceptance of Terms',
      body: 'By downloading, installing, or accessing the TresPero desktop application or website, you agree to be bound by these Terms of Service, all applicable laws, and financial regulations. If you do not agree to these terms, you are prohibited from using the platform.'
    },
    {
      heading: '2. License to Use',
      body: 'TresPero grants you a non-exclusive, non-transferable, personal license to download and run the software client for your own personal, non-commercial trading research. You may not:\n\n' +
            '• Decompile, reverse-engineer, or extract the signal filtration algorithms.\n' +
            '• Resell, distribute, or repackage our trading signals for commercial profit.\n' +
            '• Use automated bots or scripts to scrape data from our web sockets without authorization.'
    },
    {
      heading: '3. User Accounts & Broker Sync',
      body: 'You are responsible for keeping your login credentials and connected API keys secure. TresPero acts as a local routing mechanism. You are entirely liable for all buy/sell orders executed through connected broker accounts (e.g., Vantage). We are not responsible for any security leaks arising from compromised API tokens stored on your personal device.'
    },
    {
      heading: '4. RISK WARNING & DISCLAIMER',
      body: 'PLEASE READ CAREFULLY:\n\n' +
            '• Financial trading involves extreme risk of capital loss. Past performance is never indicative of future returns.\n' +
            '• TresPero is an analytical signal indicator tool. We provide consensus math filters, not financial advice.\n' +
            '• All signals, alerts, and position calculators are for educational use. We are not a registered broker or financial advisor.\n' +
            '• TresPero holds zero liability for monetary losses incurred directly or indirectly from your trading decisions.'
    },
    {
      heading: '5. Limitation of Liability',
      body: 'In no event shall TresPero, its founders, or affiliates be liable for any damages (including trading losses, database leaks, system downtimes, or hardware crashes) arising out of the use or inability to use the desktop client.'
    },
    {
      heading: '6. Term Modification',
      body: 'We reserve the right to modify these terms at any time. We will publish changes to the homepage and update the date banner at the top of this document. Continued use of the software constitutes binding acceptance of the updated terms.'
    }
  ]

  return (
    <LegalPage
      title="Terms of Service"
      lastUpdated="June 25, 2026"
      sections={sections}
    />
  )
}
