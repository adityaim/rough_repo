'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useAuthStore } from '@/stores/auth-store'
import { useGamificationStore } from '@/stores/gamification-store'
import { useGamificationSettings } from '@/stores/gamification-settings-store'
import { MapSidebar } from '@/components/map/map-sidebar'
import { EventDetailModal } from '@/components/events/event-detail-modal'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { ChatSystem } from '@/components/chat/chat-system'
import { AuthModal } from '@/components/auth/auth-modal'
import { UserProfileModal } from '@/components/profile/user-profile-modal'
import { NotificationPanel } from '@/components/notifications/notification-system'
import { GamificationDemo } from '@/components/gamification/gamification-demo'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { GamificationToggle } from '@/components/gamification/gamification-toggle'
import { Button } from '@/components/ui/button'
import { User, Bell, LogIn } from 'lucide-react'

// Dynamic import for map to avoid SSR issues with Leaflet
const InteractiveMap = dynamic(
  () => import('@/components/map/interactive-map'),
  { 
    ssr: false,
    loading: () => <LoadingSpinner className="h-screen" />
  }
)

export default function HomePage() {
  const { isAuthenticated, checkAuth, user } = useAuthStore()
  const { notifications } = useGamificationStore()
  const { isEnabled: gamificationEnabled, showDemoPanel } = useGamificationSettings()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login')
  const [showUserProfile, setShowUserProfile] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Map Container */}
      <div className="absolute inset-0 z-0">
        <InteractiveMap />
      </div>

      {/* Top Header */}
      <div className="absolute top-0 right-0 z-20 p-4">
        <div className="flex items-center space-x-3">
          {/* Theme Toggle - Always visible */}
          <ThemeToggle />
          
          {/* Gamification Toggle - Always visible */}
          <GamificationToggle />
          
          {isAuthenticated ? (
            <>
              {/* Notifications Button - Only show if gamification is enabled */}
              {gamificationEnabled && (
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => setShowNotifications(true)}
                  className="relative bg-background/90 hover:bg-background border border-border/50"
                >
                  <Bell className="h-4 w-4" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {notifications.filter(n => !n.read).length}
                    </div>
                  )}
                </Button>
              )}

              {/* User Profile Button */}
              <Button
                variant="secondary"
                onClick={() => setShowUserProfile(true)}
                className="bg-background/90 hover:bg-background border border-border/50 flex items-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{user?.name}</span>
              </Button>
            </>
          ) : (
            <Button
              onClick={() => setShowAuthModal(true)}
              className="bg-primary hover:bg-primary/90"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          )}
        </div>
      </div>

      {/* Left Sidebar */}
      <div className="absolute left-0 top-0 z-10 h-full">
        <MapSidebar />
      </div>

      {/* Event Detail Modal */}
      <EventDetailModal />
      
      {/* Chat System */}
      <ChatSystem />

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab={authTab}
      />

      {/* User Profile Modal */}
      <UserProfileModal
        isOpen={showUserProfile}
        onClose={() => setShowUserProfile(false)}
      />

      {/* Notification Panel */}
      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />

      {/* Gamification Demo (for testing) */}
      {process.env.NODE_ENV === 'development' && gamificationEnabled && showDemoPanel && <GamificationDemo />}
    </div>
  )
}