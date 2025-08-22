'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useProductTheme } from '@/hooks/useProductTheme'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  UsersIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline'

const stats = [
  {
    name: 'Total Users',
    stat: '71,897',
    previousStat: '70,946',
    change: '12%',
    changeType: 'increase',
    icon: UsersIcon,
  },
  {
    name: 'Campaign Revenue',
    stat: '$405,091.00',
    previousStat: '$400,000.00',
    change: '2.02%',
    changeType: 'increase',
    icon: CurrencyDollarIcon,
  },
  {
    name: 'Avg. Click Rate',
    stat: '24.57%',
    previousStat: '28.62%',
    change: '4.05%',
    changeType: 'decrease',
    icon: ChartBarIcon,
  },
  {
    name: 'Email Opens',
    stat: '12,459',
    previousStat: '11,240',
    change: '10.8%',
    changeType: 'increase',
    icon: EnvelopeIcon,
  },
]

const recentActivities = [
  {
    id: 1,
    type: 'campaign',
    title: 'New Email Campaign Started',
    description: 'Summer Sale 2024 campaign launched',
    time: '2 hours ago',
    status: 'active',
  },
  {
    id: 2,
    type: 'user',
    title: 'User Registration Spike',
    description: '150 new users registered today',
    time: '4 hours ago',
    status: 'positive',
  },
  {
    id: 3,
    type: 'poll',
    title: 'Poll Results Available',
    description: 'Customer satisfaction poll completed',
    time: '6 hours ago',
    status: 'completed',
  },
  {
    id: 4,
    type: 'nps',
    title: 'NPS Score Updated',
    description: 'Monthly NPS tracking report generated',
    time: '1 day ago',
    status: 'info',
  },
]

export default function Dashboard() {
  const { currentProduct, colors, getButtonStyle, getCardAccentStyle } = useProductTheme()
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {currentProduct.displayName} Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Welcome back! Here&apos;s what&apos;s happening with your {currentProduct.displayName} marketing campaigns.
            </p>
          </div>
          <Button style={getButtonStyle()}>
            Create Campaign
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.name} style={getCardAccentStyle()}>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <Icon className="h-6 w-6" style={{ color: colors.primary }} />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {item.name}
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {item.stat}
                        </dd>
                      </dl>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center">
                      {item.changeType === 'increase' ? (
                        <ArrowUpIcon className="h-4 w-4 text-green-500" />
                      ) : (
                        <ArrowDownIcon className="h-4 w-4 text-red-500" />
                      )}
                      <span
                        className={`ml-1 text-sm font-medium ${
                          item.changeType === 'increase'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {item.change}
                      </span>
                      <span className="ml-1 text-sm text-gray-500">
                        from last month
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Chart component will be added here</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Engagement metrics chart</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <div className="h-2 w-2 bg-blue-600 rounded-full" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          {activity.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  Create New Campaign
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  View Analytics
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Manage Contacts
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  Export Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
