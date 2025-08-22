'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
  ChatBubbleLeftRightIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline'

const campaignTypes = [
  {
    id: 'email',
    name: 'Email Campaign',
    description: 'Send targeted email messages to your subscribers',
    icon: EnvelopeIcon,
    features: ['A/B Testing', 'Automation', 'Analytics', 'Templates'],
  },
  {
    id: 'sms',
    name: 'SMS Campaign',
    description: 'Reach customers directly with text messages',
    icon: DevicePhoneMobileIcon,
    features: ['Instant Delivery', 'High Open Rates', 'Personalization', 'Scheduling'],
  },
  {
    id: 'social',
    name: 'Social Media Campaign',
    description: 'Promote across multiple social platforms',
    icon: ChatBubbleLeftRightIcon,
    features: ['Multi-platform', 'Content Calendar', 'Engagement Tracking', 'Hashtag Analytics'],
  },
]

const templates = [
  {
    id: 1,
    name: 'Product Launch',
    type: 'Email',
    preview: 'Introduce your new product with style',
    category: 'Product',
  },
  {
    id: 2,
    name: 'Welcome Series',
    type: 'Email',
    preview: 'Onboard new subscribers effectively',
    category: 'Onboarding',
  },
  {
    id: 3,
    name: 'Promotional Sale',
    type: 'SMS',
    preview: 'Limited time offer - Act now!',
    category: 'Sales',
  },
  {
    id: 4,
    name: 'Event Invitation',
    type: 'Email',
    preview: 'Join us for our upcoming event',
    category: 'Events',
  },
]

export default function CreateCampaign() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Create Campaign</h1>
            <p className="mt-2 text-gray-600">
              Choose a campaign type and get started with your marketing efforts.
            </p>
          </div>
        </div>

        {/* Campaign Types */}
        <Card>
          <CardHeader>
            <CardTitle>Select Campaign Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {campaignTypes.map((type) => {
                const Icon = type.icon
                return (
                  <div key={type.id} className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 cursor-pointer transition-colors">
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon className="h-8 w-8 text-blue-600" />
                      <h3 className="text-lg font-medium text-gray-900">{type.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-4">{type.description}</p>
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-900">Features:</h4>
                      <ul className="space-y-1">
                        {type.features.map((feature, index) => (
                          <li key={index} className="text-sm text-gray-500 flex items-center">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button className="mt-4 w-full">
                      <PlusIcon className="h-4 w-4 mr-2" />
                      Create {type.name}
                    </Button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Start Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Start Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {templates.map((template) => (
                <div key={template.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{template.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{template.type}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{template.preview}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{template.category}</span>
                    <Button size="sm">Use Template</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Campaign Builder Form */}
        <Card>
          <CardHeader>
            <CardTitle>Campaign Builder</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter campaign name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Email Campaign</option>
                    <option>SMS Campaign</option>
                    <option>Social Media</option>
                    <option>Multi-channel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Description
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe your campaign objectives..."
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Audience
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>All Contacts</option>
                    <option>Subscribers</option>
                    <option>High-value Customers</option>
                    <option>Recent Visitors</option>
                    <option>Custom Segment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Schedule
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="date"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <input
                      type="time"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline">Save as Draft</Button>
                <Button>
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Schedule Campaign
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
