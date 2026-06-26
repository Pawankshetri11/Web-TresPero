import LegalPage from '../components/common/LegalPage'

export default function CookiePolicy() {
  const sections = [
    {
      heading: '1. What Are Cookies and Local Storage?',
      body: 'Cookies are small text files placed on your browser or device by websites you visit. In addition to cookies, TresPero utilizes local storage technologies in both the browser and desktop client to save your personalized configurations (such as dark theme preferences or dashboard layout positions) locally.'
    },
    {
      heading: '2. How We Use Cookies',
      body: 'We utilize cookies and client-side storage technologies for the following essential purposes:\n\n' +
            '• Authentication: Keeping you logged in securely as you switch between the web features and account panels.\n' +
            '• Preferences: Remembering your interface choices (e.g. Light/Dark mode status, default lot calculation variables, selected chart tickers).\n' +
            '• Performance Metrics: Storing temporary server-response cache variables to accelerate dashboard load times.'
    },
    {
      heading: '3. Analytics and Performance Cookies',
      body: 'To optimize the desktop client distribution and troubleshoot connectivity delays, we use anonymous third-party cookies (such as basic Google Analytics or self-hosted tracking nodes). This data compiles zero personal identifiers and registers only browser agents, response times, and general location coordinates (country level).'
    },
    {
      heading: '4. Managing Cookie Settings',
      body: 'You hold full authority to restrict cookies. You can manage preferences directly inside your browser settings or clear the cache inside the desktop application preferences tab. Please note that disabling cookies completely may prevent account sync features from functioning correctly.'
    }
  ]

  return (
    <LegalPage
      title="Cookie Policy"
      lastUpdated="June 25, 2026"
      sections={sections}
    />
  )
}
