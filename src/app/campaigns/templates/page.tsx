'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  DocumentTextIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  StarIcon,
} from '@heroicons/react/24/outline'

const templates = [
  {
    id: 1,
    name: 'Welcome Email Series',
    type: 'Email',
    category: 'Onboarding',
    description: 'Multi-step welcome sequence for new subscribers',
    usage: 156,
    rating: 4.8,
    lastModified: '2024-02-20',
    thumbnail: '/api/placeholder/300/200',
    tags: ['welcome', 'onboarding', 'email'],
  },
  {
    id: 2,
    name: 'Product Launch Announcement',
    type: 'Email',
    category: 'Product',
    description: 'Professional template for announcing new products',
    usage: 89,
    rating: 4.6,
    lastModified: '2024-02-18',
    thumbnail: '/api/placeholder/300/200',
    tags: ['product', 'launch', 'announcement'],
  },
  {
    id: 3,
    name: 'Newsletter Monthly',
    type: 'Email',
    category: 'Newsletter',
    description: 'Clean, modern monthly newsletter template',
    usage: 234,
    rating: 4.9,
    lastModified: '2024-02-15',
    thumbnail: '/api/placeholder/300/200',
    tags: ['newsletter', 'monthly', 'updates'],
  },
  {
    id: 4,
    name: 'Cart Abandonment',
    type: 'Email',
    category: 'E-commerce',
    description: 'Recovery email for abandoned shopping carts',
    usage: 342,
    rating: 4.7,
    lastModified: '2024-02-12',
    thumbnail: '/api/placeholder/300/200',
    tags: ['cart', 'abandonment', 'recovery'],
  },
  {
    id: 5,
    name: 'Flash Sale SMS',
    type: 'SMS',
    category: 'Promotional',
    description: 'Urgent SMS template for flash sales and limited offers',
    usage: 178,
    rating: 4.5,
    lastModified: '2024-02-10',
    thumbnail: '/api/placeholder/300/200',
    tags: ['sms', 'flash sale', 'promotion'],
  },
  {
    id: 6,
    name: 'Event Invitation',
    type: 'Email',
    category: 'Events',
    description: 'Elegant invitation template for events and webinars',
    usage: 67,
    rating: 4.8,
    lastModified: '2024-02-08',
    thumbnail: '/api/placeholder/300/200',
    tags: ['event', 'invitation', 'webinar'],
  },
  {
    id: 7,
    name: 'Customer Survey',
    type: 'Email',
    category: 'Feedback',
    description: 'Template to collect customer feedback and reviews',
    usage: 123,
    rating: 4.4,
    lastModified: '2024-02-05',
    thumbnail: '/api/placeholder/300/200',
    tags: ['survey', 'feedback', 'review'],
  },
  {
    id: 8,
    name: 'Social Media Post',
    type: 'Social',
    category: 'Social Media',
    description: 'Versatile template for social media campaigns',
    usage: 256,
    rating: 4.6,
    lastModified: '2024-02-03',
    thumbnail: '/api/placeholder/300/200',
    tags: ['social', 'post', 'engagement'],
  },
]

const categories = [
  { name: 'All Templates', count: 8, active: true },
  { name: 'Email', count: 6, active: false },
  { name: 'SMS', count: 1, active: false },
  { name: 'Social', count: 1, active: false },
  { name: 'Onboarding', count: 1, active: false },
  { name: 'E-commerce', count: 1, active: false },
  { name: 'Events', count: 1, active: false },
]

const getTypeColor = (type: string) => {
  switch (type) {
    case 'Email': return 'bg-blue-100 text-blue-800'
    case 'SMS': return 'bg-green-100 text-green-800'
    case 'Social': return 'bg-purple-100 text-purple-800'
    case 'Push': return 'bg-orange-100 text-orange-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const templateStats = [
  { label: 'Total Templates', value: '24', change: '+3' },
  { label: 'Most Used', value: 'Newsletter', change: '342 uses' },
  { label: 'Avg Rating', value: '4.7', change: '+0.2' },
  { label: 'Created This Month', value: '5', change: '+2' },
]

export default function CampaignTemplates() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Campaign Templates</h1>
            <p className="mt-2 text-gray-600">
              Ready-to-use templates for all your marketing campaigns.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Template
          </Button>
        </div>

        {/* Template Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {templateStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <DocumentTextIcon className="h-6 w-6 text-indigo-600" />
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Categories Sidebar */}
          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm rounded-md transition-colors ${
                      category.active 
                        ? 'bg-blue-100 text-blue-700 font-medium' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>{category.name}</span>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Templates Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template) => (
                <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <DocumentTextIcon className="h-12 w-12 text-gray-400" />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(template.type)}`}>
                        {template.type}
                      </span>
                      <div className="flex items-center">
                        <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{template.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-1">{template.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{template.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {template.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                      {template.tags.length > 2 && (
                        <span className="text-xs text-gray-500">+{template.tags.length - 2} more</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>Used {template.usage} times</span>
                      <span>{template.lastModified}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        Use Template
                      </Button>
                      <Button size="sm" variant="outline">
                        <EyeIcon className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <PencilIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Popular Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Most Popular Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {templates.slice(0, 4).map((template) => (
                <div key={template.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    <DocumentTextIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">{template.name}</div>
                    <div className="text-xs text-gray-500">{template.usage} uses • {template.rating}★</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Template Builder */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <PlusIcon className="h-8 w-8 text-blue-600 mb-2" />
                <div className="font-medium text-gray-900">Create from Scratch</div>
                <div className="text-sm text-gray-500">Start with a blank template</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <DocumentTextIcon className="h-8 w-8 text-green-600 mb-2" />
                <div className="font-medium text-gray-900">Import Template</div>
                <div className="text-sm text-gray-500">Upload your own template</div>
              </button>
              <button className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 text-left">
                <StarIcon className="h-8 w-8 text-yellow-600 mb-2" />
                <div className="font-medium text-gray-900">Browse Library</div>
                <div className="text-sm text-gray-500">Explore more templates</div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
