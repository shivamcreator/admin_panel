'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  PlusIcon,
  TrophyIcon,
  UserGroupIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  PlayIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'

const tournamentStats = [
  { label: 'Active Tournaments', value: '12', change: '+25%' },
  { label: 'Total Prize Pool', value: '$45,000', change: '+18%' },
  { label: 'Registered Players', value: '2,847', change: '+32%' },
  { label: 'Completed Tournaments', value: '156', change: '+12%' },
]

const tournaments = [
  {
    id: 1,
    name: 'Weekly Poker Championship',
    game: 'Texas Hold\'em',
    type: 'Multi-table',
    status: 'Registration Open',
    entryFee: '$50',
    prizePool: '$5,000',
    maxPlayers: 200,
    registered: 147,
    startTime: '2024-03-01 20:00',
    duration: '3 hours',
  },
  {
    id: 2,
    name: 'Rummy Masters League',
    game: 'Points Rummy',
    type: 'League',
    status: 'In Progress',
    entryFee: '$25',
    prizePool: '$2,500',
    maxPlayers: 100,
    registered: 100,
    startTime: '2024-02-28 19:00',
    duration: '2 hours',
  },
  {
    id: 3,
    name: 'High Stakes Showdown',
    game: 'No Limit Hold\'em',
    type: 'Heads-up',
    status: 'Registration Open',
    entryFee: '$200',
    prizePool: '$15,000',
    maxPlayers: 64,
    registered: 32,
    startTime: '2024-03-03 21:00',
    duration: '4 hours',
  },
  {
    id: 4,
    name: 'Beginner Friendly Tournament',
    game: 'Limit Hold\'em',
    type: 'Multi-table',
    status: 'Scheduled',
    entryFee: '$10',
    prizePool: '$1,000',
    maxPlayers: 150,
    registered: 23,
    startTime: '2024-03-05 18:00',
    duration: '2.5 hours',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Registration Open': return 'bg-green-100 text-green-800'
    case 'In Progress': return 'bg-blue-100 text-blue-800'
    case 'Scheduled': return 'bg-yellow-100 text-yellow-800'
    case 'Completed': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const upcomingEvents = [
  { name: 'Monthly Championship Finals', date: '2024-03-10', prize: '$20,000' },
  { name: 'Spring Poker Series', date: '2024-03-15', prize: '$50,000' },
  { name: 'Rummy World Cup Qualifier', date: '2024-03-20', prize: '$30,000' },
]

export default function Tournaments() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tournament Management</h1>
            <p className="mt-2 text-gray-600">
              Create and manage gaming tournaments across all platforms.
            </p>
          </div>
          <Button>
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Tournament
          </Button>
        </div>

        {/* Tournament Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tournamentStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrophyIcon className="h-6 w-6 text-yellow-600" />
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Tournaments */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Active Tournaments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tournaments.map((tournament) => (
                    <div key={tournament.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{tournament.name}</h3>
                          <p className="text-sm text-gray-600">{tournament.game} • {tournament.type}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tournament.status)}`}>
                          {tournament.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-600">
                            <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                            Entry: {tournament.entryFee}
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <TrophyIcon className="h-4 w-4 mr-1" />
                            Prize Pool: {tournament.prizePool}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-600">
                            <UserGroupIcon className="h-4 w-4 mr-1" />
                            {tournament.registered}/{tournament.maxPlayers} players
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            Duration: {tournament.duration}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">
                          <CalendarIcon className="h-4 w-4 inline mr-1" />
                          {new Date(tournament.startTime).toLocaleString()}
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          {tournament.status === 'In Progress' && (
                            <Button size="sm">
                              <PlayIcon className="h-4 w-4 mr-1" />
                              Watch Live
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Registration Progress</span>
                          <span>{Math.round((tournament.registered / tournament.maxPlayers) * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(tournament.registered / tournament.maxPlayers) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tournament Types */}
            <Card>
              <CardHeader>
                <CardTitle>Tournament Types</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <TrophyIcon className="h-4 w-4 mr-2" />
                    Poker Tournaments
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrophyIcon className="h-4 w-4 mr-2" />
                    Rummy Championships
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrophyIcon className="h-4 w-4 mr-2" />
                    Mixed Game Events
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrophyIcon className="h-4 w-4 mr-2" />
                    Special Events
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Major Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-medium text-gray-900">{event.name}</h4>
                      <p className="text-sm text-gray-600">{event.date}</p>
                      <p className="text-sm font-medium text-green-600">{event.prize} Prize Pool</p>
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
                <div className="space-y-2">
                  <Button className="w-full" size="sm">
                    <PlusIcon className="h-4 w-4 mr-2" />
                    New Tournament
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    <TrophyIcon className="h-4 w-4 mr-2" />
                    View Leaderboard
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    <UserGroupIcon className="h-4 w-4 mr-2" />
                    Player Rankings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
