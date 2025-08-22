'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/24/outline'

const npsData = {
  currentScore: 67,
  previousScore: 62,
  promoters: 542,
  detractors: 87,
  passives: 156,
  totalResponses: 785,
}

const npsHistory = [
  { month: 'Jan', score: 58 },
  { month: 'Feb', score: 62 },
  { month: 'Mar', score: 65 },
  { month: 'Apr', score: 67 },
]

export default function NPSTracking() {
  const trend = npsData.currentScore > npsData.previousScore ? 'up' : 'down'
  const trendValue = Math.abs(npsData.currentScore - npsData.previousScore)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">NPS Tracking</h1>
            <p className="mt-2 text-gray-600">
              Monitor your Net Promoter Score and customer satisfaction metrics.
            </p>
          </div>
          <Button>
            Create NPS Survey
          </Button>
        </div>

        {/* NPS Overview */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-blue-600">{npsData.currentScore}</div>
                  <p className="text-sm text-gray-500">Current NPS Score</p>
                </div>
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="mt-4 flex items-center">
                {trend === 'up' ? (
                  <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
                )}
                <span className={`ml-1 text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {trendValue} points
                </span>
                <span className="ml-1 text-sm text-gray-500">vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-green-600">{npsData.promoters}</div>
                  <p className="text-sm text-gray-500">Promoters</p>
                </div>
                <div className="text-sm text-green-600 font-medium">
                  {((npsData.promoters / npsData.totalResponses) * 100).toFixed(1)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-yellow-600">{npsData.passives}</div>
                  <p className="text-sm text-gray-500">Passives</p>
                </div>
                <div className="text-sm text-yellow-600 font-medium">
                  {((npsData.passives / npsData.totalResponses) * 100).toFixed(1)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-red-600">{npsData.detractors}</div>
                  <p className="text-sm text-gray-500">Detractors</p>
                </div>
                <div className="text-sm text-red-600 font-medium">
                  {((npsData.detractors / npsData.totalResponses) * 100).toFixed(1)}%
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* NPS Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>NPS Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">NPS trend chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Response Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-green-600">Promoters (9-10)</span>
                  <span className="text-sm text-gray-500">{npsData.promoters} responses</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${(npsData.promoters / npsData.totalResponses) * 100}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-yellow-600">Passives (7-8)</span>
                  <span className="text-sm text-gray-500">{npsData.passives} responses</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-600 h-2 rounded-full" 
                    style={{ width: `${(npsData.passives / npsData.totalResponses) * 100}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-red-600">Detractors (0-6)</span>
                  <span className="text-sm text-gray-500">{npsData.detractors} responses</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full" 
                    style={{ width: `${(npsData.detractors / npsData.totalResponses) * 100}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border-l-4 border-green-400 pl-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-green-600 text-white px-2 py-1 rounded text-sm font-bold">9</span>
                  <span className="text-sm text-gray-500">2 hours ago</span>
                </div>
                <p className="mt-2 text-gray-700">&quot;Excellent service and support. Very satisfied with the product quality.&quot;</p>
              </div>
              
              <div className="border-l-4 border-yellow-400 pl-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-600 text-white px-2 py-1 rounded text-sm font-bold">7</span>
                  <span className="text-sm text-gray-500">5 hours ago</span>
                </div>
                <p className="mt-2 text-gray-700">&quot;Good product, but could improve response time.&quot;</p>
              </div>
              
              <div className="border-l-4 border-red-400 pl-4">
                <div className="flex items-center space-x-2">
                  <span className="bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">4</span>
                  <span className="text-sm text-gray-500">1 day ago</span>
                </div>
                <p className="mt-2 text-gray-700">&quot;Had issues with the setup process. Needs improvement.&quot;</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
