import { Link } from 'react-router-dom'
import { Activity, Users, DollarSign, TrendingUp } from 'lucide-react'
import { ROUTES } from '../routes/paths'

const stats = [
  { icon: Users, label: 'Active Users', value: '12,345' },
  { icon: DollarSign, label: 'Revenue', value: '$45,231' },
  { icon: Activity, label: 'Active Sessions', value: '892' },
  { icon: TrendingUp, label: 'Growth', value: '+12.5%' },
]

export default function Dashboard() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-2">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening.</p>
        </div>
        <Link to={ROUTES.HOME} className="btn-secondary text-sm">Logout</Link>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <Icon className="w-8 h-8 text-brand-600" />
            </div>
            <p className="text-sm text-gray-500 mt-3">{label}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded-xl border border-gray-200">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <p className="text-gray-500 mt-2">No recent activity to show.</p>
      </div>
    </div>
  )
}
