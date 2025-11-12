import { create } from 'zustand'
import { DUMMY_EVENTS } from '@/lib/dummy-data'

export interface Event {
  id: string
  title: string
  description: string
  organizer: {
    id: string
    name: string
    isVerified: boolean
    avatar?: string
  }
  location: {
    lat: number
    lng: number
    address: string
    city: string
    state: string
  }
  category: string
  startDate: string
  endDate: string
  price: number // 0 for free events
  maxAttendees?: number
  currentAttendees: number
  images: string[]
  tags: string[]
  isPublic: boolean
  chatRoomId?: string
  ticketUrl?: string
  requirements?: string[]
  createdAt: string
  updatedAt: string
}

export interface EventFilters {
  category?: string
  dateRange?: {
    start: string
    end: string
  }
  priceRange?: {
    min: number
    max: number
  }
  distance?: number
  search?: string
}

interface EventsState {
  events: Event[]
  selectedEvent: Event | null
  isLoading: boolean
  filters: EventFilters
  userLocation: { lat: number; lng: number } | null
  
  // Actions
  fetchEvents: (filters?: EventFilters) => Promise<void>
  createEvent: (eventData: Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'currentAttendees'>) => Promise<Event>
  updateEvent: (eventId: string, updates: Partial<Event>) => Promise<void>
  deleteEvent: (eventId: string) => Promise<void>
  joinEvent: (eventId: string) => Promise<void>
  leaveEvent: (eventId: string) => Promise<void>
  selectEvent: (event: Event | null) => void
  setFilters: (filters: EventFilters) => void
  setUserLocation: (location: { lat: number; lng: number }) => void
  getNearbyEvents: (lat: number, lng: number, radius: number) => Event[]
}

export const useEventsStore = create<EventsState>((set, get) => ({
  events: DUMMY_EVENTS,
  selectedEvent: null,
  isLoading: false,
  filters: {},
  userLocation: null,

  fetchEvents: async (filters = {}) => {
    set({ isLoading: true })
    
    try {
      const queryParams = new URLSearchParams()
      
      if (filters.category) queryParams.append('category', filters.category)
      if (filters.search) queryParams.append('search', filters.search)
      if (filters.dateRange) {
        queryParams.append('startDate', filters.dateRange.start)
        queryParams.append('endDate', filters.dateRange.end)
      }
      if (filters.priceRange) {
        queryParams.append('minPrice', filters.priceRange.min.toString())
        queryParams.append('maxPrice', filters.priceRange.max.toString())
      }
      
      const { userLocation } = get()
      if (userLocation) {
        queryParams.append('lat', userLocation.lat.toString())
        queryParams.append('lng', userLocation.lng.toString())
        if (filters.distance) {
          queryParams.append('radius', filters.distance.toString())
        }
      }

      // TODO: Replace with actual API call
      const response = await fetch(`/api/events?${queryParams.toString()}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch events')
      }
      
      const events = await response.json()
      set({ events, isLoading: false, filters })
    } catch (error) {
      set({ isLoading: false })
      throw error
    }
  },

  createEvent: async (eventData) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData)
      })
      
      if (!response.ok) {
        throw new Error('Failed to create event')
      }
      
      const newEvent = await response.json()
      
      set((state) => ({
        events: [...state.events, newEvent]
      }))
      
      return newEvent
    } catch (error) {
      throw error
    }
  },

  updateEvent: async (eventId, updates) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })
      
      if (!response.ok) {
        throw new Error('Failed to update event')
      }
      
      const updatedEvent = await response.json()
      
      set((state) => ({
        events: state.events.map(event => 
          event.id === eventId ? updatedEvent : event
        ),
        selectedEvent: state.selectedEvent?.id === eventId ? updatedEvent : state.selectedEvent
      }))
    } catch (error) {
      throw error
    }
  },

  deleteEvent: async (eventId) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'DELETE'
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete event')
      }
      
      set((state) => ({
        events: state.events.filter(event => event.id !== eventId),
        selectedEvent: state.selectedEvent?.id === eventId ? null : state.selectedEvent
      }))
    } catch (error) {
      throw error
    }
  },

  joinEvent: async (eventId) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/events/${eventId}/join`, {
        method: 'POST'
      })
      
      if (!response.ok) {
        throw new Error('Failed to join event')
      }
      
      // Update attendee count
      set((state) => ({
        events: state.events.map(event =>
          event.id === eventId
            ? { ...event, currentAttendees: event.currentAttendees + 1 }
            : event
        ),
        selectedEvent: state.selectedEvent?.id === eventId
          ? { ...state.selectedEvent, currentAttendees: state.selectedEvent.currentAttendees + 1 }
          : state.selectedEvent
      }))
    } catch (error) {
      throw error
    }
  },

  leaveEvent: async (eventId) => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch(`/api/events/${eventId}/leave`, {
        method: 'POST'
      })
      
      if (!response.ok) {
        throw new Error('Failed to leave event')
      }
      
      // Update attendee count
      set((state) => ({
        events: state.events.map(event =>
          event.id === eventId
            ? { ...event, currentAttendees: Math.max(0, event.currentAttendees - 1) }
            : event
        ),
        selectedEvent: state.selectedEvent?.id === eventId
          ? { ...state.selectedEvent, currentAttendees: Math.max(0, state.selectedEvent.currentAttendees - 1) }
          : state.selectedEvent
      }))
    } catch (error) {
      throw error
    }
  },

  selectEvent: (event) => {
    set({ selectedEvent: event })
  },

  setFilters: (filters) => {
    set({ filters })
  },

  setUserLocation: (location) => {
    set({ userLocation: location })
  },

  getNearbyEvents: (lat, lng, radius) => {
    const { events } = get()
    
    // Calculate distance using Haversine formula
    const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
      const R = 6371 // Earth's radius in kilometers
      const dLat = (lat2 - lat1) * Math.PI / 180
      const dLng = (lng2 - lng1) * Math.PI / 180
      const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLng/2) * Math.sin(dLng/2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
      return R * c
    }
    
    return events.filter(event => {
      const distance = calculateDistance(lat, lng, event.location.lat, event.location.lng)
      return distance <= radius
    })
  }
}))