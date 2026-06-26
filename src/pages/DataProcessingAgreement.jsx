import LegalPage from '../components/common/LegalPage'

export default function DataProcessingAgreement() {
  const sections = [
    {
      heading: '1. Scope & Objective',
      body: 'This Data Processing Agreement (DPA) governs the processing of customer personal data by TresPero on behalf of the user. It is incorporated into and forms an integral part of the TresPero Terms of Service. The objective is to establish security rules and satisfy GDPR compliance requirements regarding data processing roles.'
    },
    {
      heading: '2. Roles and Data Controls',
      body: 'Under the scope of GDPR guidelines:\n\n' +
            '• The User (Trader) acts as the Data Controller, deciding which API connections, broker metrics, and credentials are piped through the application.\n' +
            '• TresPero acts as the Data Processor, executing the technical calculations, layout configurations, and routing instructions provided by the controller.'
    },
    {
      heading: '3. Technical Security Protocols',
      body: 'TresPero implements and maintains appropriate technical and organizational measures to defend personal data against unauthorized breach, leak, or alteration. These include:\n\n' +
            '• Enforcing industry-grade AES-256 encryption on all stored API credentials and credentials.\n' +
            '• Implementing secure database policies, restricting remote SSH access, and setting up isolated network container clusters.\n' +
            '• Ensuring regular system updates and vulnerability scans on all servers.'
    },
    {
      heading: '4. Authorized Sub-processors',
      body: 'The user grants general authorization for TresPero to engage sub-processors to assist in delivering signal processing. We execute strict contracts with all sub-processors to verify they match our security and encryption standards. A list of current sub-processors is available upon request by contacting our DPO.'
    },
    {
      heading: '5. Data Transfers Outside the EEA',
      body: 'If personal data is transferred to, or processed in, territories outside the European Economic Area (EEA) that do not hold equivalent adequacy decisions, we utilize Standard Contractual Clauses (SCCs) to establish a legally compliant data transfer corridor.'
    },
    {
      heading: '6. Data Breaches & Notifications',
      body: 'In the event of an identified security breach affecting controller personal data, TresPero will notify affected users within 72 hours of verification. We will coordinate with controllers to share the nature of the breach, expected impact, and our immediate mitigation actions.'
    },
    {
      heading: '7. Contact & Data Protection Officer',
      body: 'For any DPA concerns, inquiries regarding Standard Contractual Clauses, or to request a signed PDF copy of this DPA, please contact our Data Protection Officer at: dpo@trespero.com.'
    }
  ]

  return (
    <LegalPage
      title="Data Processing Agreement"
      lastUpdated="June 25, 2026"
      sections={sections}
    />
  )
}
