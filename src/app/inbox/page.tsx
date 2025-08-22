'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EnvelopeIcon, PencilIcon } from '@heroicons/react/24/outline'

export default function Inbox() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
            <p className="mt-2 text-gray-600">
              Manage your email communications and messages.
            </p>
          </div>
          <Button>
            <PencilIcon className="h-4 w-4 mr-2" />
            Compose
          </Button>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="text-center py-12">
              <EnvelopeIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No messages</h3>
              <p className="mt-1 text-sm text-gray-500">
                Your inbox is empty. New messages will appear here.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
