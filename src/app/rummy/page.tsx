'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlayIcon,
  UserGroupIcon,
  TrophyIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'

const rummyData = {
  activePlayers: 834,
  activeMatches: 45,
  totalGamesPlayed: 12847,
  avgGameDuration: '8:45',
}

const activeMatches = [
  {
    id: 1,
    type: 'Points Rummy',
    players: 4,
    stake: 25,
    duration: '5:23',
    status: 'In Progress',
  },
  {
    id: 2,
    type: 'Pool Rummy (101)',
    players: 6,
    stake: 50,
    duration: '12:45',
    status: 'In Progress',
  },
  {
    id: 3,
    type: 'Deals Rummy',
    players: 2,
    stake: 100,
    duration: '3:12',
    status: 'In Progress',
  },
]

export default function Rummy() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rummy Management</h1>
            <p className="mt-2 text-gray-600">
              Manage rummy games, tournaments, and player analytics.
            </p>
          </div>
          <Button>
            <PlayIcon className="h-4 w-4 mr-2" />
            New Tournament
          </Button>
        </div>

        {/* Rummy Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <UserGroupIcon className="h-6 w-6 text-blue-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">{rummyData.activePlayers}</div>
                  <p className="text-sm text-gray-500">Active Players</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <PlayIcon className="h-6 w-6 text-green-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-green-600">{rummyData.activeMatches}</div>
                  <p className="text-sm text-gray-500">Active Matches</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrophyIcon className="h-6 w-6 text-purple-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-purple-600">{rummyData.totalGamesPlayed.toLocaleString()}</div>
                  <p className="text-sm text-gray-500">Total Games</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-yellow-600">{rummyData.avgGameDuration}</div>
                  <p className="text-sm text-gray-500">Avg Duration</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Matches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Game Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Players
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Stake
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Duration
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {activeMatches.map((match) => (
                      <tr key={match.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{match.type}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{match.players}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">${match.stake}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{match.duration}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Button variant="outline" size="sm">View</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Game Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <p className="text-gray-500">Rummy analytics chart will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
