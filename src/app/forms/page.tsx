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
} from '@heroicons/react/24/outline'

const forms = [
  {
    id: 1,
    name: 'Newsletter Signup',
    type: 'Subscription',
    status: 'Published',
    submissions: 1247,
    conversionRate: '12.4%',
    createdAt: '2024-01-15',
    lastModified: '2024-02-20',
  },
  {
    id: 2,
    name: 'Contact Us',
    type: 'Contact',
    status: 'Published',
    submissions: 89,
    conversionRate: '8.9%',
    createdAt: '2024-01-20',
    lastModified: '2024-02-18',
  },
  {
    id: 3,
    name: 'Product Demo Request',
    type: 'Lead Generation',
    status: 'Published',
    submissions: 456,
    conversionRate: '15.2%',
    createdAt: '2024-02-01',
    lastModified: '2024-02-22',
  },
  {
    id: 4,
    name: 'Event Registration',
    type: 'Registration',
    status: 'Draft',
    submissions: 0,
    conversionRate: '0%',
    createdAt: '2024-02-25',
    lastModified: '2024-02-25',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Published': return 'bg-green-100 text-green-800'
    case 'Draft': return 'bg-yellow-100 text-yellow-800'
    case 'Archived': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export default function Forms() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Forms</h1>
            <p className="mt-2 text-gray-600">
              Create and manage custom forms for lead generation and data collection.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Form
          </Button>
        </div>

        {/* Form Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DocumentTextIcon className="h-6 w-6 text-blue-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">24</div>
                  <p className="text-sm text-gray-500">Total Forms</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DocumentTextIcon className="h-6 w-6 text-green-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-green-600">18</div>
                  <p className="text-sm text-gray-500">Published</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DocumentTextIcon className="h-6 w-6 text-yellow-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-yellow-600">6</div>
                  <p className="text-sm text-gray-500">Drafts</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DocumentTextIcon className="h-6 w-6 text-purple-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-purple-600">3,892</div>
                  <p className="text-sm text-gray-500">Total Submissions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Start Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <DocumentTextIcon className="h-8 w-8 text-blue-600" />
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Newsletter Signup</h3>
                    <p className="text-xs text-gray-500">Collect email subscribers</p>
                  </div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <DocumentTextIcon className="h-8 w-8 text-green-600" />
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Contact Form</h3>
                    <p className="text-xs text-gray-500">General inquiries</p>
                  </div>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 cursor-pointer">
                <div className="flex items-center space-x-3">
                  <DocumentTextIcon className="h-8 w-8 text-purple-600" />
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Lead Generation</h3>
                    <p className="text-xs text-gray-500">Capture leads</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Forms Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Forms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Form Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submissions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Conversion Rate
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Modified
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {forms.map((form) => (
                    <tr key={form.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-3" />
                          <div className="text-sm font-medium text-gray-900">
                            {form.name}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{form.type}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(form.status)}`}>
                          {form.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{form.submissions.toLocaleString()}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{form.conversionRate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{form.lastModified}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <EyeIcon className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <PencilIcon className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <TrashIcon className="h-4 w-4" />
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
