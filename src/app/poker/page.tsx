'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  TrophyIcon,
  PlayIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline'

const pokerStats = {
  totalPlayers: 1247,
  activeGames: 23,
  todayRevenue: 8450,
  topWinner: 'Player123',
}

const pokerGames = [
  {
    id: 1,
    name: 'Texas Hold\'em - High Stakes',
    players: 8,
    maxPlayers: 9,
    buyIn: 1000,
    pot: 8500,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Omaha - Regular',
    players: 6,
    maxPlayers: 8,
    buyIn: 250,
    pot: 1800,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Seven Card Stud',
    players: 4,
    maxPlayers: 6,
    buyIn: 100,
    pot: 450,
    status: 'Waiting',
  },
]

const leaderboard = [
  { rank: 1, player: 'PokerPro21', wins: 156, earnings: 45000 },
  { rank: 2, player: 'CardShark99', wins: 142, earnings: 38500 },
  { rank: 3, player: 'BluffMaster', wins: 128, earnings: 32000 },
  { rank: 4, player: 'RiverRat', wins: 119, earnings: 28500 },
]

export default function Poker() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Poker Management</h1>
            <p className="mt-2 text-gray-600">
              Manage poker games, tournaments, and player statistics.
            </p>
          </div>
          <Button>
            <PlayIcon className="h-4 w-4 mr-2" />
            New Game
          </Button>
        </div>

        {/* Poker Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <UserGroupIcon className="h-6 w-6 text-blue-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-gray-900">{pokerStats.totalPlayers}</div>
                  <p className="text-sm text-gray-500">Total Players</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <PlayIcon className="h-6 w-6 text-green-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-green-600">{pokerStats.activeGames}</div>
                  <p className="text-sm text-gray-500">Active Games</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CurrencyDollarIcon className="h-6 w-6 text-yellow-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-yellow-600">${pokerStats.todayRevenue.toLocaleString()}</div>
                  <p className="text-sm text-gray-500">Today&apos;s Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrophyIcon className="h-6 w-6 text-purple-600" />
                <div className="ml-4">
                  <div className="text-2xl font-bold text-purple-600">{pokerStats.topWinner}</div>
                  <p className="text-sm text-gray-500">Top Winner</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Games */}
          <Card>
            <CardHeader>
              <CardTitle>Active Poker Games</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pokerGames.map((game) => (
                  <div key={game.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{game.name}</h3>
                        <div className="mt-1 text-sm text-gray-500">
                          Players: {game.players}/{game.maxPlayers} • Buy-in: ${game.buyIn}
                        </div>
                        <div className="text-sm font-medium text-green-600">
                          Pot: ${game.pot.toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          game.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {game.status}
                        </span>
                        <Button variant="outline" size="sm">View</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card>
            <CardHeader>
              <CardTitle>Player Leaderboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((player) => (
                  <div key={player.rank} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                        player.rank === 1 ? 'bg-yellow-500' : 
                        player.rank === 2 ? 'bg-gray-400' : 
                        player.rank === 3 ? 'bg-yellow-600' : 'bg-gray-300'
                      }`}>
                        {player.rank}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{player.player}</div>
                        <div className="text-xs text-gray-500">{player.wins} wins</div>
                      </div>
                    </div>
                    <div className="text-sm font-medium text-green-600">
                      ${player.earnings.toLocaleString()}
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
