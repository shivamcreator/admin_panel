'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline'

const trafficSources = [
  { source: 'Organic Search', sessions: 12847, percentage: 45.2, change: '+12.5%' },
  { source: 'Direct', sessions: 8934, percentage: 31.4, change: '+8.2%' },
  { source: 'Social Media', sessions: 4562, percentage: 16.1, change: '+15.8%' },
  { source: 'Email Marketing', sessions: 2187, percentage: 7.7, change: '-2.1%' },
  { source: 'Paid Ads', sessions: 1456, percentage: 5.1, change: '+22.3%' },
  { source: 'Referrals', sessions: 934, percentage: 3.3, change: '+5.4%' },
]

const deviceTypes = [
  { device: 'Desktop', sessions: 15420, percentage: 54.2 },
  { device: 'Mobile', sessions: 11680, percentage: 41.1 },
  { device: 'Tablet', sessions: 1340, percentage: 4.7 },
]

const topCountries = [
  { country: 'United States', sessions: 8934, flag: '🇺🇸' },
  { country: 'United Kingdom', sessions: 4562, flag: '🇬🇧' },
  { country: 'Canada', sessions: 3187, flag: '🇨🇦' },
  { country: 'Australia', sessions: 2456, flag: '🇦🇺' },
  { country: 'Germany', sessions: 2134, flag: '🇩🇪' },
]

export default function TrafficSources() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Traffic Sources</h1>
            <p className="mt-2 text-gray-600">
              Analyze where your website traffic is coming from.
            </p>
          </div>
          <Button>
            <ArrowTrendingUpIcon className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Traffic Source Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Traffic Sources */}
          <Card>
            <CardHeader>
              <CardTitle>Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trafficSources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                      <span className="text-sm font-medium text-gray-900">{source.source}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{source.sessions.toLocaleString()}</span>
                      <span className="text-sm text-gray-500">{source.percentage}%</span>
                      <span className={`text-sm ${source.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {source.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Device Types */}
          <Card>
            <CardHeader>
              <CardTitle>Device Types</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deviceTypes.map((device, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {device.device === 'Desktop' && <ComputerDesktopIcon className="h-5 w-5 text-gray-500" />}
                      {device.device === 'Mobile' && <DevicePhoneMobileIcon className="h-5 w-5 text-gray-500" />}
                      {device.device === 'Tablet' && <DevicePhoneMobileIcon className="h-5 w-5 text-gray-500" />}
                      <span className="text-sm font-medium text-gray-900">{device.device}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-600">{device.sessions.toLocaleString()}</span>
                      <span className="text-sm text-gray-500">{device.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Geographic Data */}
        <Card>
          <CardHeader>
            <CardTitle>Top Countries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Country
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sessions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Percentage
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {topCountries.map((country, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-lg mr-2">{country.flag}</span>
                          <span className="text-sm font-medium text-gray-900">{country.country}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{country.sessions.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {((country.sessions / 28440) * 100).toFixed(1)}%
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Traffic Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
              <p className="text-gray-500">Traffic trends chart will be displayed here</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
