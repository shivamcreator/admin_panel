'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  CursorArrowRaysIcon,
  ChartBarIcon,
  ClockIcon,
  EyeIcon,
} from '@heroicons/react/24/outline'

const clickStreamData = {
  totalClicks: 184569,
  uniqueUsers: 12847,
  avgSessionTime: '4:32',
  bounceRate: '23.4%',
}

const topPages = [
  { page: '/dashboard', clicks: 45620, users: 8940, avgTime: '3:45' },
  { page: '/campaigns', clicks: 32150, users: 6850, avgTime: '2:15' },
  { page: '/contacts', clicks: 28450, users: 5940, avgTime: '1:50' },
  { page: '/analytics', clicks: 25680, users: 4850, avgTime: '5:20' },
  { page: '/forms', clicks: 22340, users: 4120, avgTime: '2:30' },
]

const recentActivity = [
  {
    id: 1,
    user: 'User123',
    page: '/dashboard',
    action: 'Click',
    element: 'Create Campaign Button',
    timestamp: '2 mins ago',
  },
  {
    id: 2,
    user: 'User456',
    page: '/contacts',
    action: 'Scroll',
    element: 'Contact List',
    timestamp: '3 mins ago',
  },
  {
    id: 3,
    user: 'User789',
    page: '/analytics',
    action: 'Click',
    element: 'Export Report',
    timestamp: '5 mins ago',
  },
]

export default function ClickStream() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Click Stream Analytics</h1>
            <p className="mt-2 text-gray-600">
              Track user interactions and behavior patterns across your application.
            </p>
          </div>
          <Button>
            <EyeIcon className="h-4 w-4 mr-2" />
            View Heatmap
          </Button>
        </div>

        {/* Click Stream Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CursorArrowRaysIcon className="h-6 w-6 text-blue-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">{clickStreamData.totalClicks.toLocaleString()}</div>
                  <p className="text-sm text-gray-500">Total Clicks</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ChartBarIcon className="h-6 w-6 text-green-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-green-600">{clickStreamData.uniqueUsers.toLocaleString()}</div>
                  <p className="text-sm text-gray-500">Unique Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ClockIcon className="h-6 w-6 text-purple-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-purple-600">{clickStreamData.avgSessionTime}</div>
                  <p className="text-sm text-gray-500">Avg Session Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ChartBarIcon className="h-6 w-6 text-red-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-red-600">{clickStreamData.bounceRate}</div>
                  <p className="text-sm text-gray-500">Bounce Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Pages */}
          <Card>
            <CardHeader>
              <CardTitle>Top Pages by Clicks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Page
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Clicks
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Users
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Avg Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {topPages.map((page, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{page.page}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{page.clicks.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{page.users.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{page.avgTime}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Real-time Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <CursorArrowRaysIcon className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.user} performed {activity.action.toLowerCase()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.element} on {activity.page}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Click Stream Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>User Journey Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
              <p className="text-gray-500">Click stream flow visualization will be displayed here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
