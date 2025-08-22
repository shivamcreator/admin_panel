'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  CursorArrowRaysIcon,
  EyeIcon,
  ClockIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline'

const behaviorMetrics = [
  { metric: 'Page Views', value: '45,678', change: '+12.5%' },
  { metric: 'Unique Page Views', value: '32,456', change: '+8.2%' },
  { metric: 'Avg. Time on Page', value: '2:34', change: '+15.8%' },
  { metric: 'Bounce Rate', value: '34.2%', change: '-5.1%' },
]

const topPages = [
  { page: '/dashboard', views: 12847, time: '3:45', bounce: '23.4%' },
  { page: '/campaigns', views: 8934, time: '2:15', bounce: '45.6%' },
  { page: '/contacts', views: 7652, time: '1:50', bounce: '52.1%' },
  { page: '/analytics', views: 6543, time: '5:20', bounce: '18.9%' },
  { page: '/forms', views: 5432, time: '2:30', bounce: '38.7%' },
]

const userFlow = [
  { step: '1. Landing Page', users: 1000, dropOff: '10%' },
  { step: '2. Product Page', users: 900, dropOff: '15%' },
  { step: '3. Pricing Page', users: 765, dropOff: '25%' },
  { step: '4. Signup Form', users: 574, dropOff: '35%' },
  { step: '5. Confirmation', users: 373, dropOff: '0%' },
]

export default function UserBehavior() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Behavior</h1>
            <p className="mt-2 text-gray-600">
              Understand how users interact with your website.
            </p>
          </div>
          <Button>
            <EyeIcon className="h-4 w-4 mr-2" />
            View Heatmap
          </Button>
        </div>

        {/* Behavior Metrics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {behaviorMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <CursorArrowRaysIcon className="h-6 w-6 text-blue-600" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                    <p className="text-sm text-gray-500">{metric.metric}</p>
                    <span className={`text-sm ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Pages */}
          <Card>
            <CardHeader>
              <CardTitle>Top Pages by Views</CardTitle>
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
                        Views
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Avg Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Bounce Rate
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
                          <div className="text-sm text-gray-900">{page.views.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{page.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{page.bounce}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* User Flow */}
          <Card>
            <CardHeader>
              <CardTitle>User Flow Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userFlow.map((step, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{step.step}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{step.users} users</span>
                      <span className="text-sm text-red-600">{step.dropOff} drop-off</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Behavior Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Page Interaction Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <CursorArrowRaysIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Interactive heatmap visualization will be displayed here</p>
                <Button className="mt-4">
                  <ArrowPathIcon className="h-4 w-4 mr-2" />
                  Generate Heatmap
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Session Recording */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Session Recordings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((session) => (
                <div key={session} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <EyeIcon className="h-5 w-5 text-gray-500" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Session #{session}</div>
                      <div className="text-sm text-gray-500">Duration: 5:23 • Pages: 7 • Conversions: 1</div>
                    </div>
                  </div>
                  <Button size="sm">
                    <EyeIcon className="h-4 w-4 mr-2" />
                    Watch
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
