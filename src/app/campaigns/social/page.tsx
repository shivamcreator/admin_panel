'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ShareIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline'

const socialCampaigns = [
  {
    id: 1,
    name: 'Product Launch Social Buzz',
    platforms: ['Facebook', 'Twitter', 'Instagram', 'LinkedIn'],
    status: 'Active',
    posts: 12,
    totalReach: 45620,
    engagement: 3847,
    engagementRate: 8.4,
    scheduled: 8,
    published: 4,
    createdAt: '2024-02-15',
  },
  {
    id: 2,
    name: 'Valentine\'s Day Promotion',
    platforms: ['Instagram', 'Facebook'],
    status: 'Completed',
    posts: 6,
    totalReach: 28450,
    engagement: 4267,
    engagementRate: 15.0,
    scheduled: 0,
    published: 6,
    createdAt: '2024-02-10',
  },
  {
    id: 3,
    name: 'Weekly Content Series',
    platforms: ['Twitter', 'LinkedIn'],
    status: 'Scheduled',
    posts: 15,
    totalReach: 0,
    engagement: 0,
    engagementRate: 0,
    scheduled: 15,
    published: 0,
    createdAt: '2024-02-20',
  },
  {
    id: 4,
    name: 'Customer Success Stories',
    platforms: ['LinkedIn', 'Facebook', 'Twitter'],
    status: 'Draft',
    posts: 5,
    totalReach: 0,
    engagement: 0,
    engagementRate: 0,
    scheduled: 0,
    published: 0,
    createdAt: '2024-02-22',
  },
]

const getPlatformColor = (platform: string) => {
  switch (platform) {
    case 'Facebook': return 'bg-blue-100 text-blue-800'
    case 'Twitter': return 'bg-sky-100 text-sky-800'
    case 'Instagram': return 'bg-pink-100 text-pink-800'
    case 'LinkedIn': return 'bg-indigo-100 text-indigo-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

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

const socialStats = [
  { label: 'Total Reach', value: '74,070', change: '+22%' },
  { label: 'Engagement Rate', value: '11.8%', change: '+4.2%' },
  { label: 'Active Campaigns', value: '1', change: '0' },
  { label: 'Posts Published', value: '10', change: '+5' },
]

const contentCalendar = [
  {
    date: '2024-02-25',
    time: '09:00',
    platform: 'Instagram',
    content: 'Behind the scenes: Product development',
    status: 'Scheduled',
  },
  {
    date: '2024-02-25',
    time: '14:00',
    platform: 'Facebook',
    content: 'Customer testimonial featuring Sarah M.',
    status: 'Scheduled',
  },
  {
    date: '2024-02-26',
    time: '10:00',
    platform: 'LinkedIn',
    content: 'Industry insights: Marketing trends 2024',
    status: 'Scheduled',
  },
  {
    date: '2024-02-26',
    time: '16:00',
    platform: 'Twitter',
    content: 'Quick tip: Boost your productivity with...',
    status: 'Scheduled',
  },
]

const topPerformingPosts = [
  {
    id: 1,
    content: 'New feature announcement: AI-powered analytics',
    platform: 'LinkedIn',
    reach: 12450,
    engagement: 1890,
    engagementRate: 15.2,
    publishedAt: '2024-02-20',
  },
  {
    id: 2,
    content: 'Customer success story: How Company X increased ROI by 300%',
    platform: 'Facebook',
    reach: 8960,
    engagement: 1340,
    engagementRate: 15.0,
    publishedAt: '2024-02-18',
  },
  {
    id: 3,
    content: 'Behind the scenes: Our team working on the next big feature',
    platform: 'Instagram',
    reach: 6540,
    engagement: 890,
    engagementRate: 13.6,
    publishedAt: '2024-02-15',
  },
]

export default function SocialMediaCampaigns() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Social Media Campaigns</h1>
            <p className="mt-2 text-gray-600">
              Manage and schedule content across all your social media platforms.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            New Social Campaign
          </Button>
        </div>

        {/* Social Media Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {socialStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-purple-600" />
                  <div className="ml-4">
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <span className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : stat.change === '0' ? 'text-gray-500' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Campaigns Table */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media Campaigns</CardTitle>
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
                      Platforms
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Posts
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Reach
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Engagement
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Engagement Rate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {socialCampaigns.map((campaign) => (
                    <tr key={campaign.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-500">
                          {campaign.published} published, {campaign.scheduled} scheduled
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-wrap gap-1">
                          {campaign.platforms.map((platform) => (
                            <span
                              key={platform}
                              className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getPlatformColor(platform)}`}
                            >
                              {platform}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.posts} posts</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.totalReach.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{campaign.engagement.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-green-600">{campaign.engagementRate}%</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button className="text-blue-600 hover:text-blue-900">
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button className="text-blue-600 hover:text-blue-900">
                            <ShareIcon className="h-4 w-4" />
                          </button>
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
          {/* Content Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Content Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {contentCalendar.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg">
                    <CalendarIcon className="h-5 w-5 text-gray-400 mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium text-gray-900">
                          {item.date} at {item.time}
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPlatformColor(item.platform)}`}>
                          {item.platform}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{item.content}</div>
                      <div className="text-xs text-green-600 mt-1">{item.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Top Performing Posts */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformingPosts.map((post) => (
                  <div key={post.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPlatformColor(post.platform)}`}>
                        {post.platform}
                      </span>
                      <div className="text-xs text-gray-500">{post.publishedAt}</div>
                    </div>
                    <p className="text-sm text-gray-900 mb-3">{post.content}</p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{post.reach.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">Reach</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-gray-900">{post.engagement.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">Engagement</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-green-600">{post.engagementRate}%</div>
                        <div className="text-xs text-gray-500">Rate</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
