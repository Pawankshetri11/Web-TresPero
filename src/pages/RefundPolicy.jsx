import LegalPage from '../components/common/LegalPage'

export default function RefundPolicy() {
  const sections = [
    {
      heading: '1. Free Desktop Application Distribution',
      body: 'The native desktop application of TresPero is distributed as a completely free software tool. All local indicators, position sizing engines, and broker synchronizations are fully unlocked upon installation with no subscriptions or licensing fees.'
    },
    {
      heading: '2. Cloud & Web Application Services',
      body: 'Please note that certain prospective cloud-hosted features, web browser interfaces, or advanced remote data computation servers (some of which are currently in development/pre-launch) may operate under premium subscription tiers, usage-based credits, or billing cycles upon official release. Complete details regarding cloud billing parameters will be provided upon the official public release of those portals.'
    },
    {
      heading: '3. Payment Transactions and Refund Scope',
      body: 'No payment transactions occur on our platform for the desktop application. If you elect to purchase subscription tiers for upcoming web engines or link external paid data services, billing cycles and refund windows will be governed by the specific subscription terms agreed upon checkout or the third-party providers\' policies.'
    },
    {
      heading: '4. Brokerage Commissions and Execution Costs',
      body: 'Executing trades via connected brokerages (such as Vantage or MetaTrader servers) will incur standard transaction costs, including spreads, trading commissions, and overnight rollover swaps. These execution fees are billed directly by your broker and are completely independent of TresPero\'s free client services.'
    }
  ]

  return (
    <LegalPage
      title="Billing & Free Software Policy"
      lastUpdated="June 25, 2026"
      sections={sections}
    />
  )
}
