'use client'

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dialog, Transition } from '@headlessui/react'
import {
  XMarkIcon,
  HomeIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UsersIcon,
  CogIcon,
  PresentationChartLineIcon,
  EnvelopeIcon,
  CalendarIcon,
  TableCellsIcon,
  ClipboardDocumentListIcon,
  CursorArrowRaysIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  ListBulletIcon,
  UserPlusIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  TagIcon,
  FunnelIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ArrowTrendingUpIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useProduct } from '@/contexts/ProductContext'

interface NavigationItem {
  name: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  children?: NavigationItem[]
}

const navigation: NavigationItem[] = [
  { 
    name: 'Dashboard', 
    href: '/dashboard', 
    icon: HomeIcon 
  },
  {
    name: 'Analytics',
    icon: ChartBarIcon,
    children: [
      { name: 'Overview', href: '/analytics', icon: ChartBarIcon },
      { name: 'Traffic Sources', href: '/analytics/traffic', icon: GlobeAltIcon },
      { name: 'User Behavior', href: '/analytics/behavior', icon: CursorArrowRaysIcon },
      { name: 'Conversion Funnel', href: '/analytics/funnel', icon: FunnelIcon },
      { name: 'Revenue Reports', href: '/analytics/revenue', icon: CurrencyDollarIcon },
    ]
  },
  {
    name: 'Campaigns',
    icon: PresentationChartLineIcon,
    children: [
      { name: 'All Campaigns', href: '/campaigns', icon: ListBulletIcon },
      { name: 'Create Campaign', href: '/campaigns/create', icon: PlusIcon },
      { name: 'Email Campaigns', href: '/campaigns/email', icon: EnvelopeIcon },
      { name: 'SMS Campaigns', href: '/campaigns/sms', icon: DevicePhoneMobileIcon },
      { name: 'Social Media', href: '/campaigns/social', icon: ChatBubbleLeftRightIcon },
      { name: 'Performance', href: '/campaigns/performance', icon: ArrowTrendingUpIcon },
      { name: 'Templates', href: '/campaigns/templates', icon: DocumentTextIcon },
      { name: 'Automation', href: '/campaigns/automation', icon: CogIcon },
      { name: 'Segmentation', href: '/campaigns/segmentation', icon: FunnelIcon },
    ]
  },
  {
    name: 'Contacts',
    icon: UsersIcon,
    children: [
      { name: 'All Contacts', href: '/contacts', icon: UsersIcon },
      { name: 'Add Contact', href: '/contacts/add', icon: UserPlusIcon },
      { name: 'Contact Lists', href: '/contacts/lists', icon: ListBulletIcon },
      { name: 'Segments', href: '/contacts/segments', icon: TagIcon },
      { name: 'Import/Export', href: '/contacts/import', icon: DocumentTextIcon },
    ]
  },
  {
    name: 'Forms',
    icon: DocumentTextIcon,
    children: [
      { name: 'All Forms', href: '/forms', icon: DocumentTextIcon },
      { name: 'Create Form', href: '/forms/create', icon: PlusIcon },
      { name: 'Form Builder', href: '/forms/builder', icon: PencilIcon },
      { name: 'Submissions', href: '/forms/submissions', icon: ListBulletIcon },
      { name: 'Templates', href: '/forms/templates', icon: DocumentTextIcon },
    ]
  },
  {
    name: 'Communication',
    icon: EnvelopeIcon,
    children: [
      { name: 'Inbox', href: '/inbox', icon: EnvelopeIcon },
      { name: 'Chat Support', href: '/inbox/chat', icon: ChatBubbleLeftRightIcon },
      { name: 'Phone Calls', href: '/inbox/calls', icon: PhoneIcon },
      { name: 'Team Messages', href: '/inbox/team', icon: UsersIcon },
    ]
  },
  {
    name: 'Data & Reports',
    icon: TableCellsIcon,
    children: [
      { name: 'Data Tables', href: '/data-tables', icon: TableCellsIcon },
      { name: 'Custom Reports', href: '/reports/custom', icon: ChartBarIcon },
      { name: 'Export Data', href: '/reports/export', icon: DocumentTextIcon },
      { name: 'Data Visualization', href: '/reports/charts', icon: ChartBarIcon },
    ]
  },
  {
    name: 'Engagement',
    icon: ClipboardDocumentListIcon,
    children: [
      { name: 'Polls', href: '/polls', icon: ClipboardDocumentListIcon },
      { name: 'NPS Tracking', href: '/nps-tracking', icon: ChartBarIcon },
      { name: 'Surveys', href: '/polls/surveys', icon: ClipboardDocumentListIcon },
      { name: 'Feedback', href: '/polls/feedback', icon: ChatBubbleLeftRightIcon },
    ]
  },
  {
    name: 'Gaming',
    icon: ChartBarIcon,
    children: [
      { name: 'Poker', href: '/poker', icon: ChartBarIcon },
      { name: 'Rummy', href: '/rummy', icon: ChartBarIcon },
      { name: 'Tournaments', href: '/gaming/tournaments', icon: ChartBarIcon },
      { name: 'Leaderboards', href: '/gaming/leaderboards', icon: ListBulletIcon },
    ]
  },
  { 
    name: 'Calendar', 
    href: '/calendar', 
    icon: CalendarIcon 
  },
  { 
    name: 'Opt-in Management', 
    href: '/optin', 
    icon: UsersIcon 
  },
  { 
    name: 'Click Stream', 
    href: '/click-stream', 
    icon: CursorArrowRaysIcon 
  },
  {
    name: 'Settings',
    icon: CogIcon,
    children: [
      { name: 'General', href: '/settings', icon: CogIcon },
      { name: 'User Management', href: '/settings/users', icon: UsersIcon },
      { name: 'Integrations', href: '/settings/integrations', icon: BuildingOfficeIcon },
      { name: 'API Keys', href: '/settings/api', icon: ComputerDesktopIcon },
      { name: 'Notifications', href: '/settings/notifications', icon: EnvelopeIcon },
    ]
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const { currentProduct } = useProduct()

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    )
  }

  const isItemActive = (item: NavigationItem): boolean => {
    if (item.href && pathname === item.href) return true
    if (item.children) {
      return item.children.some(child => child.href === pathname)
    }
    return false
  }

  const renderNavigationItem = (item: NavigationItem, level = 0) => {
    const Icon = item.icon
    const isActive = isItemActive(item)
    const isExpanded = expandedItems.includes(item.name)
    const hasChildren = item.children && item.children.length > 0

    if (hasChildren) {
      return (
        <div key={item.name}>
          <button
            onClick={() => toggleExpanded(item.name)}
            className={cn(
              isActive
                ? 'text-white'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
              'group flex items-center w-full px-2 py-2 text-sm font-medium rounded-md',
              level > 0 ? 'ml-4' : ''
            )}
            style={isActive ? { backgroundColor: currentProduct.primaryColor } : {}}
          >
            <Icon
              className={cn(
                isActive ? 'text-gray-700' : 'text-gray-600 group-hover:text-gray-700',
                'mr-3 h-6 w-6 flex-shrink-0'
              )}
              aria-hidden="true"
            />
            <span className="flex-1 text-left">{item.name}</span>
            {isExpanded ? (
              <ChevronDownIcon className="ml-3 h-5 w-5 text-gray-600" />
            ) : (
              <ChevronRightIcon className="ml-3 h-5 w-5 text-gray-600" />
            )}
          </button>
          {isExpanded && item.children && (
            <div className="ml-6 space-y-1 mt-1">
              {item.children.map(child => renderNavigationItem(child, level + 1))}
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        key={item.name}
        href={item.href || '/'}
        className={cn(
          pathname === item.href
            ? 'text-white'
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
          'group flex items-center px-2 py-2 text-sm font-medium rounded-md',
          level > 0 ? 'ml-4' : ''
        )}
        style={pathname === item.href ? { backgroundColor: currentProduct.primaryColor } : {}}
        onClick={() => onClose()}
      >
        <Icon
          className={cn(
            pathname === item.href ? 'text-gray-700' : 'text-gray-600 group-hover:text-gray-700',
            'mr-3 h-5 w-5 flex-shrink-0'
          )}
          aria-hidden="true"
        />
        {item.name}
      </Link>
    )
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full w-full">
      <div 
        className="flex items-center h-16 flex-shrink-0 px-3"
        style={{ backgroundColor: currentProduct.primaryColor }}
      >
        <div className="flex items-center min-w-0 w-full">
          <Image
            className="h-7 w-auto flex-shrink-0"
            src="/logo.svg"
            alt="Martech Panel"
            width={28}
            height={28}
          />
          <div className="ml-2 flex flex-col min-w-0 flex-1">
            <span className="text-white text-sm font-semibold truncate leading-tight">
              Martech Panel
            </span>
            <span className="text-white text-xs opacity-75 truncate leading-tight">
              {currentProduct.displayName}
            </span>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-y-auto bg-white">
        <nav className="flex-1 px-2 py-4 space-y-1">
          {navigation.map((item) => renderNavigationItem(item))}
        </nav>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
          </Transition.Child>

          <div className="fixed inset-0 flex z-40">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute top-0 right-0 -mr-12 pt-2">
                    <button
                      type="button"
                      className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                      onClick={onClose}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true" />
                    </button>
                  </div>
                </Transition.Child>
                <SidebarContent />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:z-50">
        <SidebarContent />
      </div>
    </>
  )
}
