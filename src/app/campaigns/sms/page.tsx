'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  DevicePhoneMobileIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
} from '@heroicons/react/24/outline'

const smsCampaigns = [
  {
    id: 1,
    name: 'Flash Sale Alert',
    message: '🔥 Flash Sale! 50% off all items. Code: FLASH50. Valid until midnight!',
    status: 'Active',
    sent: 2840,
    delivered: 2820,
    clicked: 456,
    failed: 20,
    clickRate: 16.1,
    deliveryRate: 99.3,
    createdAt: '2024-02-20',
    scheduledFor: '2024-02-20 14:00:00',
  },
  {
    id: 2,
    name: 'Order Confirmation',
    message: 'Thank you for your order! Order #{{order_id}} is confirmed. Track: {{tracking_link}}',
    status: 'Active',
    sent: 5620,
    delivered: 5605,
    clicked: 2802,
    failed: 15,
    clickRate: 50.0,
    deliveryRate: 99.7,
    createdAt: '2024-02-15',
    scheduledFor: null,
  },
  {
    id: 3,
    name: 'Appointment Reminder',
    message: 'Reminder: Your appointment is tomorrow at {{time}}. Reply CANCEL to cancel.',
    status: 'Scheduled',
    sent: 0,
    delivered: 0,
    clicked: 0,
    failed: 0,
    clickRate: 0,
    deliveryRate: 0,
    createdAt: '2024-02-22',
    scheduledFor: '2024-02-25 09:00:00',
  },
  {
    id: 4,
    name: 'Two-Factor Authentication',
    message: 'Your verification code is: {{code}}. Do not share this code with anyone.',
    status: 'Active',
    sent: 12450,
    delivered: 12430,
    clicked: 0,
    failed: 20,
    clickRate: 0,
    deliveryRate: 99.8,
    createdAt: '2024-02-01',
    scheduledFor: null,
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

const smsStats = [
  { label: 'Total Sent', value: '20,910', change: '+25%' },
  { label: 'Delivery Rate', value: '99.5%', change: '+0.3%' },
  { label: 'Avg Click Rate', value: '16.5%', change: '+3.2%' },
  { label: 'Active Campaigns', value: '3', change: '+1' },
]

const smsTemplates = [
  {
    id: 1,
    name: 'Welcome SMS',
    message: 'Welcome to {{brand}}! Reply STOP to opt out.',
    category: 'Onboarding',
  },
  {
    id: 2,
    name: 'Promotional',
    message: '🎉 Special offer! {{discount}}% off {{product}}. Code: {{code}}',
    category: 'Marketing',
  },
  {
    id: 3,
    name: 'Shipping Update',
    message: 'Your order {{order_id}} has shipped! Track: {{tracking_url}}',
    category: 'Transactional',
  },
  {
    id: 4,
    name: 'Event Reminder',
    message: 'Reminder: {{event_name}} starts in {{time}}. See you there!',
    category: 'Events',
  },
]

export default function SMSCampaigns() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">SMS Campaigns</h1>
            <p className="mt-2 text-gray-600">
              Create and manage SMS marketing campaigns with high delivery rates.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            New SMS Campaign
          </Button>
        </div>

        {/* SMS Campaign Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {smsStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <DevicePhoneMobileIcon className="h-6 w-6 text-green-600" />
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

        {/* SMS Campaigns Table */}
        <Card>
          <CardHeader>
            <CardTitle>SMS Campaigns</CardTitle>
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
                      Clicked
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Delivery Rate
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
                  {smsCampaigns.map((campaign) => (
                    <tr key={campaign.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">{campaign.message}</div>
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
                        {campaign.failed > 0 && (
                          <div className="text-xs text-red-500">{campaign.failed} failed</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.clicked.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-green-600">{campaign.deliveryRate}%</div>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SMS Templates */}
          <Card>
            <CardHeader>
              <CardTitle>SMS Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {smsTemplates.map((template) => (
                  <div key={template.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{template.name}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{template.category}</span>
                    </div>
                    <p className="text-sm text-gray-600">{template.message}</p>
                    <div className="flex justify-end mt-2">
                      <Button size="sm" variant="outline">Use Template</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* SMS Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>SMS Best Practices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Keep it concise</h4>
                    <p className="text-sm text-gray-600">Limit messages to 160 characters for optimal delivery</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Include clear CTA</h4>
                    <p className="text-sm text-gray-600">Make your call-to-action obvious and actionable</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Timing matters</h4>
                    <p className="text-sm text-gray-600">Send messages during business hours for better engagement</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-medium text-gray-900">Personalization</h4>
                    <p className="text-sm text-gray-600">Use customer names and relevant information</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
