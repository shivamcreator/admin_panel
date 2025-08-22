'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
} from '@heroicons/react/24/outline'

const campaigns = [
  {
    id: 1,
    name: 'Summer Sale 2024',
    type: 'Email',
    status: 'Active',
    sent: 15420,
    opens: 3847,
    clicks: 892,
    budget: 5000,
    spent: 2850,
  },
  {
    id: 2,
    name: 'Welcome Series',
    type: 'Email',
    status: 'Active',
    sent: 8950,
    opens: 2156,
    clicks: 654,
    budget: 3000,
    spent: 1200,
  },
  {
    id: 3,
    name: 'Product Launch',
    type: 'Social',
    status: 'Paused',
    sent: 25000,
    opens: 8750,
    clicks: 1250,
    budget: 10000,
    spent: 7500,
  },
  {
    id: 4,
    name: 'Black Friday',
    type: 'Email',
    status: 'Draft',
    sent: 0,
    opens: 0,
    clicks: 0,
    budget: 15000,
    spent: 0,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-green-100 text-green-800'
    case 'Paused': return 'bg-yellow-100 text-yellow-800'
    case 'Draft': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export default function Campaigns() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaigns</h1>
            <p className="mt-2 text-gray-600">
              Create and manage your marketing campaigns across all channels.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            New Campaign
          </Button>
        </div>

        {/* Campaign Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-gray-900">24</div>
              <p className="text-sm text-gray-500">Total Campaigns</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-600">12</div>
              <p className="text-sm text-gray-500">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-yellow-600">4</div>
              <p className="text-sm text-gray-500">Paused</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-gray-600">8</div>
              <p className="text-sm text-gray-500">Drafts</p>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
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
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sent/Budget
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {campaign.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.type}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.sent.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">${campaign.budget.toLocaleString()} budget</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {campaign.opens} opens, {campaign.clicks} clicks
                        </div>
                        <div className="text-sm text-gray-500">
                          {campaign.sent > 0 ? ((campaign.opens / campaign.sent) * 100).toFixed(1) : 0}% open rate
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {campaign.status === 'Active' ? (
                            <Button variant="outline" size="sm">
                              <PauseIcon className="h-4 w-4" />
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm">
                              <PlayIcon className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
