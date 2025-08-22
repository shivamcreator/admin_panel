'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'

const polls = [
  {
    id: 1,
    title: 'Customer Satisfaction Survey',
    status: 'Active',
    responses: 1247,
    createdAt: '2024-02-01',
    endDate: '2024-03-01',
  },
  {
    id: 2,
    title: 'Product Feature Feedback',
    status: 'Active',
    responses: 856,
    createdAt: '2024-02-15',
    endDate: '2024-03-15',
  },
  {
    id: 3,
    title: 'Website User Experience',
    status: 'Closed',
    responses: 2134,
    createdAt: '2024-01-01',
    endDate: '2024-01-31',
  },
]

export default function Polls() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Polls</h1>
            <p className="mt-2 text-gray-600">
              Create and manage polls to gather customer feedback.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Poll
          </Button>
        </div>

        {/* Poll Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ClipboardDocumentListIcon className="h-6 w-6 text-blue-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">12</div>
                  <p className="text-sm text-gray-500">Total Polls</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ChartBarIcon className="h-6 w-6 text-green-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-green-600">8</div>
                  <p className="text-sm text-gray-500">Active Polls</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ClipboardDocumentListIcon className="h-6 w-6 text-purple-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-purple-600">15,847</div>
                  <p className="text-sm text-gray-500">Total Responses</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ChartBarIcon className="h-6 w-6 text-yellow-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-yellow-600">73%</div>
                  <p className="text-sm text-gray-500">Avg Response Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Polls List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Polls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {polls.map((poll) => (
                <div key={poll.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">{poll.title}</h3>
                      <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                        <span>Status: {poll.status}</span>
                        <span>Responses: {poll.responses}</span>
                        <span>Created: {poll.createdAt}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">View Results</Button>
                      <Button variant="outline" size="sm">Edit</Button>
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
