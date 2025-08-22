'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  UserGroupIcon,
  FunnelIcon,
  ChartBarIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowRightIcon,
  UsersIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
  BellIcon,
} from '@heroicons/react/24/outline'

const segments = [
  {
    id: 1,
    name: 'High-Value Customers',
    description: 'Customers who have made purchases over $500 in the last 6 months',
    count: 1245,
    conditions: 'Purchase Amount > $500 AND Last Purchase < 6 months',
    tags: ['VIP', 'High Value'],
    growth: '+12%',
    channels: ['Email', 'SMS', 'Push'],
    lastUpdated: '2 hours ago',
    campaigns: 5,
    openRate: '68%',
    clickRate: '24%',
    color: 'bg-purple-100 text-purple-800',
  },
  {
    id: 2,
    name: 'New Subscribers',
    description: 'Users who subscribed in the last 30 days',
    count: 892,
    conditions: 'Subscription Date > 30 days ago',
    tags: ['New', 'Welcome'],
    growth: '+45%',
    channels: ['Email', 'Push'],
    lastUpdated: '1 hour ago',
    campaigns: 3,
    openRate: '72%',
    clickRate: '31%',
    color: 'bg-green-100 text-green-800',
  },
  {
    id: 3,
    name: 'Cart Abandoners',
    description: 'Users who added items to cart but didn\'t complete purchase',
    count: 2156,
    conditions: 'Cart Abandoned = True AND Last Activity < 24 hours',
    tags: ['Recovery', 'E-commerce'],
    growth: '+8%',
    channels: ['Email', 'SMS'],
    lastUpdated: '30 minutes ago',
    campaigns: 2,
    openRate: '45%',
    clickRate: '18%',
    color: 'bg-orange-100 text-orange-800',
  },
  {
    id: 4,
    name: 'Inactive Users',
    description: 'Users who haven\'t engaged in the last 60 days',
    count: 3567,
    conditions: 'Last Activity > 60 days',
    tags: ['Re-engagement', 'Inactive'],
    growth: '-5%',
    channels: ['Email', 'Push'],
    lastUpdated: '4 hours ago',
    campaigns: 2,
    openRate: '28%',
    clickRate: '12%',
    color: 'bg-red-100 text-red-800',
  },
  {
    id: 5,
    name: 'Mobile Users',
    description: 'Users who primarily use mobile devices',
    count: 5234,
    conditions: 'Primary Device = Mobile',
    tags: ['Mobile', 'App Users'],
    growth: '+23%',
    channels: ['Push', 'SMS'],
    lastUpdated: '6 hours ago',
    campaigns: 4,
    openRate: '58%',
    clickRate: '22%',
    color: 'bg-blue-100 text-blue-800',
  },
  {
    id: 6,
    name: 'Geographic - West Coast',
    description: 'Users located on the West Coast (CA, OR, WA)',
    count: 1876,
    conditions: 'State IN (CA, OR, WA)',
    tags: ['Geographic', 'Regional'],
    growth: '+7%',
    channels: ['Email', 'SMS', 'Push'],
    lastUpdated: '1 day ago',
    campaigns: 3,
    openRate: '62%',
    clickRate: '19%',
    color: 'bg-indigo-100 text-indigo-800',
  },
]

const segmentStats = [
  { label: 'Total Segments', value: '18', change: '+3', icon: FunnelIcon },
  { label: 'Total Contacts', value: '25,847', change: '+1,234', icon: UsersIcon },
  { label: 'Avg Segment Size', value: '1,436', change: '+89', icon: UserGroupIcon },
  { label: 'Active Campaigns', value: '24', change: '+6', icon: ChartBarIcon },
]

const getChannelIcon = (channel: string) => {
  switch (channel) {
    case 'Email': return <EnvelopeIcon className="h-4 w-4" />
    case 'SMS': return <DevicePhoneMobileIcon className="h-4 w-4" />
    case 'Push': return <BellIcon className="h-4 w-4" />
    default: return null
  }
}

const segmentTemplates = [
  {
    name: 'Behavioral Targeting',
    description: 'Target users based on their actions and behavior',
    icon: ChartBarIcon,
    color: 'text-blue-600',
    examples: ['Page Views', 'Purchase History', 'Email Engagement'],
  },
  {
    name: 'Demographic Segmentation',
    description: 'Group users by age, gender, location, and other demographics',
    icon: UserGroupIcon,
    color: 'text-green-600',
    examples: ['Age Groups', 'Location', 'Gender'],
  },
  {
    name: 'Purchase-Based',
    description: 'Segment customers based on purchase patterns and value',
    icon: FunnelIcon,
    color: 'text-purple-600',
    examples: ['Order Value', 'Frequency', 'Product Category'],
  },
  {
    name: 'Engagement Levels',
    description: 'Group users by how actively they engage with your brand',
    icon: ChartBarIcon,
    color: 'text-orange-600',
    examples: ['High Engaged', 'Medium Engaged', 'Low Engaged'],
  },
]

export default function CampaignSegmentation() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaign Segmentation</h1>
            <p className="mt-2 text-gray-600">
              Create targeted audience segments for more effective campaigns.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Segment
          </Button>
        </div>

        {/* Segmentation Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {segmentStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <stat.icon className="h-8 w-8 text-indigo-600" />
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

        {/* Segments List */}
        <div className="space-y-4">
          {segments.map((segment) => (
            <Card key={segment.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{segment.name}</h3>
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${segment.color}`}>
                        {segment.count.toLocaleString()} contacts
                      </span>
                      {segment.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-gray-600 mb-3">{segment.description}</p>
                    
                    <div className="text-sm text-gray-500 mb-4">
                      <strong>Conditions:</strong> {segment.conditions}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{segment.growth}</div>
                        <div className="text-sm text-gray-500">Growth Rate</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{segment.campaigns}</div>
                        <div className="text-sm text-gray-500">Active Campaigns</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{segment.openRate}</div>
                        <div className="text-sm text-gray-500">Avg Open Rate</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{segment.clickRate}</div>
                        <div className="text-sm text-gray-500">Avg Click Rate</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Channels:</span>
                        {segment.channels.map((channel) => (
                          <div key={channel} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded text-xs">
                            {getChannelIcon(channel)}
                            <span>{channel}</span>
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">Updated {segment.lastUpdated}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <EyeIcon className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button size="sm">
                      Create Campaign
                      <ArrowRightIcon className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Segment Overlap Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Segment Overlap Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">High-Value Customers ∩ Mobile Users</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">234 contacts</div>
                  <div className="text-sm text-gray-600">18.8% overlap</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">New Subscribers ∩ Mobile Users</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">567 contacts</div>
                  <div className="text-sm text-gray-600">63.6% overlap</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="font-medium">Cart Abandoners ∩ West Coast</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">189 contacts</div>
                  <div className="text-sm text-gray-600">8.8% overlap</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Segment Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Segmentation Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {segmentTemplates.map((template, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer">
                  <template.icon className={`h-12 w-12 ${template.color} mb-4`} />
                  <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                  <div className="space-y-1">
                    {template.examples.map((example) => (
                      <div key={example} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block mr-1">
                        {example}
                      </div>
                    ))}
                  </div>
                  <Button size="sm" className="w-full mt-4" variant="outline">
                    Use Template
                  </Button>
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
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <PlusIcon className="h-8 w-8 text-blue-600 mb-2" />
                <div className="font-medium text-gray-900">Create Custom Segment</div>
                <div className="text-sm text-gray-500">Build segment with custom conditions</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <FunnelIcon className="h-8 w-8 text-green-600 mb-2" />
                <div className="font-medium text-gray-900">Import Contact List</div>
                <div className="text-sm text-gray-500">Upload CSV to create segment</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <ChartBarIcon className="h-8 w-8 text-purple-600 mb-2" />
                <div className="font-medium text-gray-900">Segment Analytics</div>
                <div className="text-sm text-gray-500">View detailed segment insights</div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
