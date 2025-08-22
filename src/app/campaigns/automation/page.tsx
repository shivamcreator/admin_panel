'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  CalendarIcon,
  ClockIcon,
  UserGroupIcon,
  PlayIcon,
  PauseIcon,
  TrashIcon,
  EyeIcon,
  PencilIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'

const automatedCampaigns = [
  {
    id: 1,
    name: 'Welcome Series',
    type: 'Email Sequence',
    status: 'Active',
    trigger: 'New Subscriber',
    emails: 3,
    subscribers: 1245,
    openRate: '68%',
    clickRate: '24%',
    conversionRate: '12%',
    lastTriggered: '2 hours ago',
    nextEmail: 'Day 3: Getting Started Guide',
    timeline: [
      { day: 1, title: 'Welcome & Introduction', sent: true },
      { day: 3, title: 'Getting Started Guide', upcoming: true },
      { day: 7, title: 'Success Stories', upcoming: true },
    ]
  },
  {
    id: 2,
    name: 'Cart Abandonment',
    type: 'Email + SMS',
    status: 'Active',
    trigger: 'Cart Abandoned 1hr',
    emails: 3,
    subscribers: 892,
    openRate: '45%',
    clickRate: '18%',
    conversionRate: '8%',
    lastTriggered: '15 minutes ago',
    nextEmail: 'Reminder: Items waiting in cart',
    timeline: [
      { day: 0.04, title: 'Immediate Reminder', sent: true },
      { day: 1, title: 'Special Discount Offer', upcoming: true },
      { day: 3, title: 'Last Chance', upcoming: true },
    ]
  },
  {
    id: 3,
    name: 'Post-Purchase',
    type: 'Email Sequence',
    status: 'Active',
    trigger: 'Purchase Complete',
    emails: 4,
    subscribers: 2156,
    openRate: '72%',
    clickRate: '31%',
    conversionRate: '15%',
    lastTriggered: '5 minutes ago',
    nextEmail: 'Order Confirmation',
    timeline: [
      { day: 0, title: 'Order Confirmation', sent: true },
      { day: 1, title: 'Shipping Notification', upcoming: true },
      { day: 7, title: 'Review Request', upcoming: true },
      { day: 30, title: 'Replenishment Offer', upcoming: true },
    ]
  },
  {
    id: 4,
    name: 'Re-engagement',
    type: 'Email + Push',
    status: 'Paused',
    trigger: 'Inactive 30 days',
    emails: 2,
    subscribers: 567,
    openRate: '28%',
    clickRate: '12%',
    conversionRate: '5%',
    lastTriggered: '3 days ago',
    nextEmail: 'We miss you!',
    timeline: [
      { day: 0, title: 'We miss you!', sent: true },
      { day: 3, title: 'Exclusive comeback offer', upcoming: true },
    ]
  },
  {
    id: 5,
    name: 'Birthday Campaign',
    type: 'Email + SMS',
    status: 'Active',
    trigger: 'Birthday Date',
    emails: 2,
    subscribers: 3241,
    openRate: '85%',
    clickRate: '42%',
    conversionRate: '28%',
    lastTriggered: '1 day ago',
    nextEmail: 'Happy Birthday!',
    timeline: [
      { day: 0, title: 'Happy Birthday!', sent: true },
      { day: 7, title: 'Birthday week bonus', upcoming: true },
    ]
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-green-100 text-green-800'
    case 'Paused': return 'bg-yellow-100 text-yellow-800'
    case 'Draft': return 'bg-gray-100 text-gray-800'
    case 'Completed': return 'bg-blue-100 text-blue-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Active': return <CheckCircleIcon className="h-4 w-4" />
    case 'Paused': return <PauseIcon className="h-4 w-4" />
    case 'Draft': return <ClockIcon className="h-4 w-4" />
    default: return <ExclamationTriangleIcon className="h-4 w-4" />
  }
}

const automationStats = [
  { label: 'Active Automations', value: '12', change: '+3', color: 'text-green-600' },
  { label: 'Total Subscribers', value: '8,101', change: '+245', color: 'text-blue-600' },
  { label: 'Avg Open Rate', value: '65%', change: '+5%', color: 'text-purple-600' },
  { label: 'Revenue Generated', value: '$23,450', change: '+12%', color: 'text-orange-600' },
]

export default function CampaignAutomation() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaign Automation</h1>
            <p className="mt-2 text-gray-600">
              Set up automated campaigns that trigger based on user behavior and events.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Automation
          </Button>
        </div>

        {/* Automation Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {automationStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="flex-1">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <span className={`text-sm ${stat.color}`}>{stat.change}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Automation List */}
        <div className="space-y-4">
          {automatedCampaigns.map((campaign) => (
            <Card key={campaign.id} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-xl font-semibold text-gray-900">{campaign.name}</h3>
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                        {getStatusIcon(campaign.status)}
                        <span className="ml-1">{campaign.status}</span>
                      </div>
                      <span className="text-sm text-gray-500">{campaign.type}</span>
                    </div>
                    
                    <div className="mt-2 flex items-center space-x-6 text-sm text-gray-600">
                      <span>Trigger: {campaign.trigger}</span>
                      <span>{campaign.emails} emails</span>
                      <span>{campaign.subscribers.toLocaleString()} subscribers</span>
                    </div>
                    
                    <div className="mt-4 grid grid-cols-3 gap-6">
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{campaign.openRate}</div>
                        <div className="text-sm text-gray-500">Open Rate</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{campaign.clickRate}</div>
                        <div className="text-sm text-gray-500">Click Rate</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{campaign.conversionRate}</div>
                        <div className="text-sm text-gray-500">Conversion Rate</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <EyeIcon className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    {campaign.status === 'Active' ? (
                      <Button size="sm" variant="outline">
                        <PauseIcon className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline">
                        <PlayIcon className="h-4 w-4" />
                      </Button>
                    )}
                    <Button size="sm" variant="outline" className="text-red-600 hover:bg-red-50">
                      <TrashIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-medium text-gray-900">Email Timeline</h4>
                    <span className="text-xs text-gray-500">Last triggered: {campaign.lastTriggered}</span>
                  </div>
                  <div className="flex items-center space-x-4 overflow-x-auto">
                    {campaign.timeline.map((email, index) => (
                      <div key={index} className="flex flex-col items-center min-w-0">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                          email.sent ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {email.day < 1 ? `${Math.round(email.day * 24)}h` : `${email.day}d`}
                        </div>
                        <div className="mt-2 text-xs text-gray-600 text-center max-w-24">
                          {email.title}
                        </div>
                        {email.sent && (
                          <CheckCircleIcon className="w-4 h-4 text-green-500 mt-1" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Automation Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Automation Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: 'Lead Nurturing',
                  description: 'Convert leads into customers with targeted content',
                  emails: 5,
                  icon: UserGroupIcon,
                  color: 'text-blue-600',
                },
                {
                  name: 'Product Launch',
                  description: 'Build excitement and drive sales for new products',
                  emails: 4,
                  icon: PlayIcon,
                  color: 'text-green-600',
                },
                {
                  name: 'Customer Onboarding',
                  description: 'Help new customers get the most from your product',
                  emails: 6,
                  icon: CheckCircleIcon,
                  color: 'text-purple-600',
                },
                {
                  name: 'Win-Back Campaign',
                  description: 'Re-engage inactive customers with special offers',
                  emails: 3,
                  icon: ClockIcon,
                  color: 'text-orange-600',
                },
                {
                  name: 'Event Promotion',
                  description: 'Drive registrations and attendance for events',
                  emails: 4,
                  icon: CalendarIcon,
                  color: 'text-pink-600',
                },
                {
                  name: 'Feedback Collection',
                  description: 'Gather customer feedback and testimonials',
                  emails: 2,
                  icon: ExclamationTriangleIcon,
                  color: 'text-indigo-600',
                },
              ].map((template, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer">
                  <div className="flex items-start space-x-3">
                    <template.icon className={`h-8 w-8 ${template.color}`} />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{template.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-gray-500">{template.emails} emails</span>
                        <Button size="sm" variant="outline">Use Template</Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
