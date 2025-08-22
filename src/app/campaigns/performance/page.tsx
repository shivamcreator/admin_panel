'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  EyeIcon,
  DocumentArrowDownIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline'

const performanceMetrics = [
  { label: 'Total ROI', value: '340%', change: '+45%', color: 'text-green-600' },
  { label: 'Conversion Rate', value: '12.8%', change: '+3.2%', color: 'text-blue-600' },
  { label: 'Cost per Acquisition', value: '$24.50', change: '-15%', color: 'text-purple-600' },
  { label: 'Customer Lifetime Value', value: '$420', change: '+22%', color: 'text-orange-600' },
]

const campaignPerformance = [
  {
    id: 1,
    name: 'Summer Sale Email Campaign',
    type: 'Email',
    status: 'Completed',
    sent: 15420,
    clicks: 2313,
    conversions: 278,
    revenue: 12450,
    roi: 320,
    ctr: 15.0,
    conversionRate: 12.0,
    costPerClick: 2.50,
    period: '2024-02-01 to 2024-02-15',
  },
  {
    id: 2,
    name: 'Product Launch Social Media',
    type: 'Social Media',
    status: 'Active',
    sent: 28450,
    clicks: 4267,
    conversions: 512,
    revenue: 25600,
    roi: 280,
    ctr: 15.0,
    conversionRate: 12.0,
    costPerClick: 1.85,
    period: '2024-02-10 to 2024-02-25',
  },
  {
    id: 3,
    name: 'Retargeting SMS Campaign',
    type: 'SMS',
    status: 'Completed',
    sent: 8934,
    clicks: 1340,
    conversions: 201,
    revenue: 8950,
    roi: 195,
    ctr: 15.0,
    conversionRate: 15.0,
    costPerClick: 0.75,
    period: '2024-02-05 to 2024-02-12',
  },
  {
    id: 4,
    name: 'Newsletter Subscription Drive',
    type: 'Multi-channel',
    status: 'Active',
    sent: 45620,
    clicks: 6843,
    conversions: 821,
    revenue: 18450,
    roi: 165,
    ctr: 15.0,
    conversionRate: 12.0,
    costPerClick: 1.25,
    period: '2024-02-01 to 2024-02-29',
  },
]

const topChannels = [
  { channel: 'Email Marketing', revenue: 45600, percentage: 38.5, campaigns: 12, roi: 325 },
  { channel: 'Social Media', revenue: 34200, percentage: 28.9, campaigns: 8, roi: 280 },
  { channel: 'SMS Marketing', revenue: 18900, percentage: 16.0, campaigns: 6, roi: 245 },
  { channel: 'Push Notifications', revenue: 12450, percentage: 10.5, campaigns: 4, roi: 190 },
  { channel: 'Direct Mail', revenue: 7200, percentage: 6.1, campaigns: 3, roi: 145 },
]

const conversionFunnel = [
  { stage: 'Impressions', count: 145620, percentage: 100, color: 'bg-blue-500' },
  { stage: 'Clicks', count: 18203, percentage: 12.5, color: 'bg-green-500' },
  { stage: 'Landing Page Views', count: 15420, percentage: 10.6, color: 'bg-yellow-500' },
  { stage: 'Sign-ups', count: 4267, percentage: 2.9, color: 'bg-orange-500' },
  { stage: 'Conversions', count: 1812, percentage: 1.2, color: 'bg-red-500' },
]

const timeFrameData = [
  { period: 'Last 7 days', revenue: 12450, conversions: 156, roi: 245 },
  { period: 'Last 30 days', revenue: 48900, conversions: 642, roi: 285 },
  { period: 'Last 90 days', revenue: 118400, conversions: 1847, roi: 312 },
  { period: 'Last 12 months', revenue: 456800, conversions: 7234, roi: 340 },
]

export default function CampaignPerformance() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaign Performance</h1>
            <p className="mt-2 text-gray-600">
              Analyze campaign effectiveness and ROI across all channels.
            </p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <CalendarDaysIcon className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            <Button>
              <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {performanceMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <ArrowTrendingUpIcon className={`h-6 w-6 ${metric.color}`} />
                  <div className="ml-4">
                    <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                    <p className="text-sm text-gray-500">{metric.label}</p>
                    <span className="text-sm text-green-600">{metric.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Campaign Performance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Campaign Performance Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Campaign
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sent/Reach
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clicks
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Conversions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Revenue
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ROI
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cost/Click
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {campaignPerformance.map((campaign) => (
                    <tr key={campaign.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-xs text-gray-500">{campaign.period}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {campaign.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.sent.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.clicks.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{campaign.ctr}% CTR</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.conversions}</div>
                        <div className="text-xs text-gray-500">{campaign.conversionRate}% rate</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-green-600">${campaign.revenue.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-green-600">{campaign.roi}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">${campaign.costPerClick}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performing Channels */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Channels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topChannels.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">{channel.channel}</span>
                        <span className="text-sm font-bold text-green-600">${channel.revenue.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{channel.campaigns} campaigns</span>
                        <span>{channel.percentage}% of total</span>
                        <span>{channel.roi}% ROI</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${channel.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Conversion Funnel */}
          <Card>
            <CardHeader>
              <CardTitle>Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionFunnel.map((stage, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">{stage.stage}</span>
                      <div className="text-right">
                        <span className="text-sm font-bold text-gray-900">{stage.count.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 ml-2">{stage.percentage}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`${stage.color} h-3 rounded-full transition-all duration-500`} 
                        style={{ width: `${stage.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Time Frame Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {timeFrameData.map((timeFrame, index) => (
                <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">{timeFrame.period}</div>
                  <div className="mt-2 space-y-1">
                    <div className="text-2xl font-bold text-green-600">${timeFrame.revenue.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">{timeFrame.conversions} conversions</div>
                    <div className="text-sm font-medium text-blue-600">{timeFrame.roi}% ROI</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Performance trend charts will be displayed here</p>
                <p className="text-sm text-gray-400">Revenue, ROI, and conversion trends over time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
