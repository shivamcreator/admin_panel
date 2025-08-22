'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  EnvelopeIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
} from '@heroicons/react/24/outline'

const emailCampaigns = [
  {
    id: 1,
    name: 'Welcome Email Series',
    subject: 'Welcome to our platform!',
    status: 'Active',
    sent: 5420,
    delivered: 5380,
    opened: 2690,
    clicked: 538,
    bounced: 40,
    unsubscribed: 12,
    openRate: 50.0,
    clickRate: 10.0,
    createdAt: '2024-02-15',
    scheduledFor: '2024-02-16 09:00:00',
  },
  {
    id: 2,
    name: 'Product Launch Announcement',
    subject: 'Exciting new features are here!',
    status: 'Scheduled',
    sent: 0,
    delivered: 0,
    opened: 0,
    clicked: 0,
    bounced: 0,
    unsubscribed: 0,
    openRate: 0,
    clickRate: 0,
    createdAt: '2024-02-20',
    scheduledFor: '2024-02-25 10:00:00',
  },
  {
    id: 3,
    name: 'Monthly Newsletter',
    subject: 'March Newsletter - Latest Updates',
    status: 'Draft',
    sent: 0,
    delivered: 0,
    opened: 0,
    clicked: 0,
    bounced: 0,
    unsubscribed: 0,
    openRate: 0,
    clickRate: 0,
    createdAt: '2024-02-22',
    scheduledFor: null,
  },
  {
    id: 4,
    name: 'Re-engagement Campaign',
    subject: 'We miss you! Come back and see what\'s new',
    status: 'Completed',
    sent: 8750,
    delivered: 8680,
    opened: 1736,
    clicked: 260,
    bounced: 70,
    unsubscribed: 45,
    openRate: 20.0,
    clickRate: 3.0,
    createdAt: '2024-02-01',
    scheduledFor: '2024-02-05 14:00:00',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-green-100 text-green-800'
    case 'Scheduled': return 'bg-blue-100 text-blue-800'
    case 'Draft': return 'bg-yellow-100 text-yellow-800'
    case 'Completed': return 'bg-gray-100 text-gray-800'
    case 'Paused': return 'bg-red-100 text-red-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const emailStats = [
  { label: 'Total Sent', value: '14,170', change: '+12%' },
  { label: 'Avg Open Rate', value: '35.0%', change: '+5.2%' },
  { label: 'Avg Click Rate', value: '6.5%', change: '+2.1%' },
  { label: 'Total Subscribers', value: '45,620', change: '+18%' },
]

export default function EmailCampaigns() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Email Campaigns</h1>
            <p className="mt-2 text-gray-600">
              Create, manage and track your email marketing campaigns.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            New Email Campaign
          </Button>
        </div>

        {/* Email Campaign Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {emailStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <EnvelopeIcon className="h-6 w-6 text-blue-600" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <span className="text-sm text-green-600">{stat.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Email Campaigns Table */}
        <Card>
          <CardHeader>
            <CardTitle>Email Campaigns</CardTitle>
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
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sent
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Delivered
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Opened
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Clicked
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Open Rate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Click Rate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {emailCampaigns.map((campaign) => (
                    <tr key={campaign.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-sm text-gray-500">{campaign.subject}</div>
                          {campaign.scheduledFor && (
                            <div className="text-xs text-gray-400">
                              Scheduled: {new Date(campaign.scheduledFor).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.sent.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.delivered.toLocaleString()}</div>
                        {campaign.bounced > 0 && (
                          <div className="text-xs text-red-500">{campaign.bounced} bounced</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.opened.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.clicked.toLocaleString()}</div>
                        {campaign.unsubscribed > 0 && (
                          <div className="text-xs text-red-500">{campaign.unsubscribed} unsubscribed</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-green-600">{campaign.openRate}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-blue-600">{campaign.clickRate}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button className="text-blue-600 hover:text-blue-900">
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          {campaign.status === 'Active' ? (
                            <button className="text-yellow-600 hover:text-yellow-900">
                              <PauseIcon className="h-4 w-4" />
                            </button>
                          ) : campaign.status === 'Scheduled' ? (
                            <button className="text-green-600 hover:text-green-900">
                              <PlayIcon className="h-4 w-4" />
                            </button>
                          ) : null}
                          <button className="text-red-600 hover:text-red-900">
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Email Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Email Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <EnvelopeIcon className="h-8 w-8 text-blue-600 mb-2" />
                <div className="font-medium text-gray-900">Welcome Email</div>
                <div className="text-sm text-gray-500">Welcome new subscribers</div>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <EnvelopeIcon className="h-8 w-8 text-green-600 mb-2" />
                <div className="font-medium text-gray-900">Newsletter</div>
                <div className="text-sm text-gray-500">Regular newsletter template</div>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <EnvelopeIcon className="h-8 w-8 text-purple-600 mb-2" />
                <div className="font-medium text-gray-900">Promotional</div>
                <div className="text-sm text-gray-500">Sales and promotions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
