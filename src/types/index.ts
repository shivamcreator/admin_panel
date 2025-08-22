// Common types for the admin dashboard

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  avatar?: string
  createdAt: Date
  lastLoginAt?: Date
}

export interface Campaign {
  id: string
  name: string
  type: 'email' | 'sms' | 'push' | 'web'
  status: 'draft' | 'active' | 'paused' | 'completed'
  createdAt: Date
  startDate: Date
  endDate?: Date
  targetAudience: number
  deliveredCount: number
  openRate: number
  clickRate: number
  conversionRate: number
  budget: number
  spent: number
}

export interface Contact {
  id: string
  email: string
  firstName?: string
  lastName?: string
  phone?: string
  tags: string[]
  subscriptionStatus: 'subscribed' | 'unsubscribed' | 'pending'
  createdAt: Date
  lastEngagement?: Date
  customFields: Record<string, string | number | boolean>
}

export interface Poll {
  id: string
  title: string
  description?: string
  questions: PollQuestion[]
  status: 'draft' | 'active' | 'closed'
  createdAt: Date
  responses: number
  targetAudience?: string[]
}

export interface PollQuestion {
  id: string
  text: string
  type: 'multiple-choice' | 'single-choice' | 'text' | 'rating'
  options?: string[]
  required: boolean
}

export interface NPSResponse {
  id: string
  userId: string
  score: number
  feedback?: string
  createdAt: Date
  campaignId?: string
}

export interface AnalyticsData {
  period: 'day' | 'week' | 'month' | 'year'
  metrics: {
    users: number
    campaigns: number
    revenue: number
    engagement: number
  }
  trends: {
    [key: string]: number[]
  }
}

export interface FormField {
  id: string
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox'
  required: boolean
  placeholder?: string
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
  }
}

export interface Form {
  id: string
  name: string
  description?: string
  fields: FormField[]
  status: 'active' | 'inactive'
  submissions: number
  createdAt: Date
  updatedAt: Date
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}
