export const DUMMY_EVENTS = [
  {
    id: '1',
    title: 'Tech Conference 2024 - Future of AI',
    description: 'Join us for an exciting conference exploring the latest developments in artificial intelligence and machine learning. Featuring renowned speakers from top tech companies and startups.',
    organizer: {
      id: 'org1',
      name: 'TechHub Delhi',
      isVerified: true,
      avatar: 'https://via.placeholder.com/40'
    },
    location: {
      lat: 28.6139,
      lng: 77.2090,
      address: 'India Gate, New Delhi, Delhi 110001',
      city: 'New Delhi',
      state: 'Delhi'
    },
    category: 'Technology',
    startDate: '2024-01-15T10:00:00Z',
    endDate: '2024-01-15T18:00:00Z',
    price: 1500,
    maxAttendees: 500,
    currentAttendees: 234,
    images: ['https://via.placeholder.com/400x300?text=Tech+Conference'],
    tags: ['AI', 'Machine Learning', 'Technology', 'Conference'],
    isPublic: true,
    chatRoomId: 'chat-event-1',
    requirements: ['Laptop required', 'Basic programming knowledge'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Mumbai Food Festival',
    description: 'Experience the best street food and cuisine Mumbai has to offer! A weekend celebration of food, culture, and community.',
    organizer: {
      id: 'org2',
      name: 'Mumbai Foodies',
      isVerified: false,
      avatar: 'https://via.placeholder.com/40'
    },
    location: {
      lat: 19.0760,
      lng: 72.8777,
      address: 'Marine Drive, Mumbai, Maharashtra 400002',
      city: 'Mumbai',
      state: 'Maharashtra'
    },
    category: 'Food & Drink',
    startDate: '2024-01-20T11:00:00Z',
    endDate: '2024-01-21T22:00:00Z',
    price: 0,
    currentAttendees: 1250,
    images: ['https://via.placeholder.com/400x300?text=Food+Festival'],
    tags: ['Food', 'Culture', 'Mumbai', 'Street Food'],
    isPublic: true,
    chatRoomId: 'chat-event-2',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    title: 'Bangalore Rock Concert',
    description: 'An electrifying night of rock music featuring local and international bands. Get ready to rock!',
    organizer: {
      id: 'org3',
      name: 'Rock Nation Events',
      isVerified: true,
      avatar: 'https://via.placeholder.com/40'
    },
    location: {
      lat: 12.9716,
      lng: 77.5946,
      address: 'Palace Grounds, Bangalore, Karnataka 560080',
      city: 'Bangalore',
      state: 'Karnataka'
    },
    category: 'Music & Concerts',
    startDate: '2024-01-25T19:00:00Z',
    endDate: '2024-01-25T23:00:00Z',
    price: 2500,
    maxAttendees: 10000,
    currentAttendees: 4500,
    images: ['https://via.placeholder.com/400x300?text=Rock+Concert'],
    tags: ['Music', 'Concert', 'Rock', 'Live Performance'],
    isPublic: true,
    chatRoomId: 'chat-event-3',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    title: 'Yoga & Wellness Retreat',
    description: 'Find your inner peace with our weekend yoga and wellness retreat in the beautiful hills of Pune.',
    organizer: {
      id: 'org4',
      name: 'Wellness Studio Pune',
      isVerified: true,
      avatar: 'https://via.placeholder.com/40'
    },
    location: {
      lat: 18.5204,
      lng: 73.8567,
      address: 'Shaniwar Wada, Pune, Maharashtra 411002',
      city: 'Pune',
      state: 'Maharashtra'
    },
    category: 'Health & Wellness',
    startDate: '2024-01-30T06:00:00Z',
    endDate: '2024-01-31T18:00:00Z',
    price: 3500,
    maxAttendees: 50,
    currentAttendees: 32,
    images: ['https://via.placeholder.com/400x300?text=Yoga+Retreat'],
    tags: ['Yoga', 'Wellness', 'Meditation', 'Health'],
    isPublic: true,
    chatRoomId: 'chat-event-4',
    requirements: ['Yoga mat', 'Comfortable clothing'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    title: 'Chennai Art Exhibition',
    description: 'Discover contemporary art from talented local artists. A showcase of paintings, sculptures, and digital art.',
    organizer: {
      id: 'org5',
      name: 'Chennai Art Gallery',
      isVerified: false,
      avatar: 'https://via.placeholder.com/40'
    },
    location: {
      lat: 13.0827,
      lng: 80.2707,
      address: 'Government Museum, Chennai, Tamil Nadu 600008',
      city: 'Chennai',
      state: 'Tamil Nadu'
    },
    category: 'Arts & Culture',
    startDate: '2024-02-05T10:00:00Z',
    endDate: '2024-02-15T19:00:00Z',
    price: 200,
    currentAttendees: 156,
    images: ['https://via.placeholder.com/400x300?text=Art+Exhibition'],
    tags: ['Art', 'Exhibition', 'Culture', 'Local Artists'],
    isPublic: true,
    chatRoomId: 'chat-event-5',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

export const DUMMY_CHAT_ROOMS = [
  {
    id: 'chat-event-1',
    name: 'Tech Conference 2024 Chat',
    type: 'event' as const,
    eventId: '1',
    participants: 234,
    isActive: true,
    unreadCount: 5
  },
  {
    id: 'chat-city-delhi',
    name: 'Delhi Community',
    type: 'city' as const,
    location: { city: 'Delhi' },
    participants: 15420,
    isActive: true,
    unreadCount: 12
  },
  {
    id: 'chat-state-maharashtra',
    name: 'Maharashtra Chat',
    type: 'state' as const,
    location: { state: 'Maharashtra' },
    participants: 45680,
    isActive: true,
    unreadCount: 3
  },
  {
    id: 'chat-global-india',
    name: 'Global India Chat',
    type: 'global' as const,
    participants: 125000,
    isActive: true,
    unreadCount: 25
  }
]

export const DUMMY_MESSAGES = [
  {
    id: 'msg1',
    content: 'Hey everyone! Really excited for this tech conference. Anyone else attending from Bangalore?',
    userId: 'user1',
    username: 'TechEnthusiast',
    timestamp: '2024-01-10T14:30:00Z',
    isAnonymous: false,
    reactions: [
      { emoji: '👍', count: 5, users: ['user2', 'user3', 'user4', 'user5', 'user6'] },
      { emoji: '🔥', count: 2, users: ['user7', 'user8'] }
    ],
    isReported: false,
    isDeleted: false
  },
  {
    id: 'msg2',
    content: 'Yes! Coming from Bangalore too. Maybe we can carpool?',
    userId: 'user2',
    username: 'CodeNinja',
    timestamp: '2024-01-10T14:35:00Z',
    isAnonymous: false,
    reactions: [],
    replyTo: 'msg1',
    isReported: false,
    isDeleted: false
  },
  {
    id: 'msg3',
    content: 'The speaker lineup looks amazing! Can\'t wait for the AI session.',
    userId: 'user3',
    username: 'AIFanatic',
    timestamp: '2024-01-10T15:00:00Z',
    isAnonymous: false,
    reactions: [
      { emoji: '🤖', count: 8, users: ['user1', 'user4', 'user5', 'user6', 'user7', 'user8', 'user9', 'user10'] }
    ],
    isReported: false,
    isDeleted: false
  }
]