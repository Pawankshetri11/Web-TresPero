import LegalPage from '../components/common/LegalPage'

export default function DMCA() {
  const sections = [
    {
      heading: 'Intellectual Property Policy',
      body: 'TresPero respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 (DMCA), we will respond expeditiously to claims of copyright infringement committed using our service.'
    },
    {
      heading: '1. Filing an Infringement Notification',
      body: (
        <>
          <p>If you are a copyright owner, or authorized to act on behalf of one, please report alleged copyright infringements taking place on or through the service by submitting a written notice containing the following:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>Identification of the copyrighted work that you claim has been infringed.</li>
            <li>Identification of the material that you claim is infringing, with enough detail for us to locate it.</li>
            <li>Your contact details, including address, telephone number, and email address.</li>
            <li>A statement that you have a good faith belief that use of the material is not authorized by the owner, its agent, or the law.</li>
            <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are the owner or authorized to act on behalf of the owner.</li>
          </ul>
        </>
      )
    },
    {
      heading: '2. Designated Agent Contact',
      body: (
        <>
          <p>Please send your infringement notices to our designated agent at:</p>
          <p className="font-medium mt-2 text-brand-600 dark:text-sky-400">Email: dmca@trespero.com</p>
        </>
      )
    },
    {
      heading: '3. Counter-Notifications',
      body: 'If you receive a notification that your content has been removed due to a copyright complaint, and you believe the removal was in error or misidentification, you may file a counter-notification with our designated agent stating your grounds for restoration of the material.'
    }
  ]

  return (
    <LegalPage
      title="DMCA Policy"
      lastUpdated="June 1, 2026"
      sections={sections}
    />
  )
}
