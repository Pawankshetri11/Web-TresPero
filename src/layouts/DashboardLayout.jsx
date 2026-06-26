import { Outlet } from 'react-router-dom'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-x py-8">
        <Outlet />
      </div>
    </div>
  )
}
