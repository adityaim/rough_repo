"use client";

import { useState } from "react";
import { useEventsStore } from "@/stores/events-store";
import { useGamificationStore } from "@/stores/gamification-store";
import { useNotifications } from "@/components/notifications/notification-system";
import { Button } from "@/components/ui/button";
import { formatDate, formatPrice } from "@/lib/utils";
import {
  X,
  Calendar,
  MapPin,
  Users,
  Tag,
  Star,
  Share2,
  Heart,
  MessageCircle,
  Ticket,
  ExternalLink,
} from "lucide-react";

export function EventDetailModal() {
  const { selectedEvent, selectEvent, joinEvent } = useEventsStore();
  const { incrementEventAttended } = useGamificationStore();
  const { showPointsNotification } = useNotifications();
  const [isJoining, setIsJoining] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  if (!selectedEvent) return null;

  const handleClose = () => {
    selectEvent(null);
  };

  const handleJoinEvent = async () => {
    setIsJoining(true);
    try {
      await joinEvent(selectedEvent.id);
      setHasJoined(true);

      // Trigger gamification rewards
      incrementEventAttended(selectedEvent.location.city);
      showPointsNotification(25, `Joined "${selectedEvent.title}"!`);
    } catch (error) {
      console.error("Failed to join event:", error);
    } finally {
      setIsJoining(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedEvent.title,
        text: selectedEvent.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleJoinChat = () => {
    // TODO: Implement chat navigation
    console.log("Join chat for event:", selectedEvent.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 animate-fade-in"
      onClick={handleClose}
    >
      <div
        className="relative bg-white dark:bg-gray-900 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Top Right Corner */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
          className="absolute top-4 right-4 z-50 p-2 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full shadow-lg transition-all hover:scale-110 hover:rotate-90 duration-200"
          aria-label="Close modal"
        >
          <X className="h-5 w-5 text-gray-600 dark:text-gray-300" />
        </button>

        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4 rounded-t-xl">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 pr-10">
            Event Details
          </h2>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Event Images */}
          {selectedEvent.images.length > 0 && (
            <div className="mb-6">
              <img
                src={selectedEvent.images[0]}
                alt={selectedEvent.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          )}

          {/* Event Title & Organizer */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedEvent.title}
            </h1>
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">Organized by</span>
              <span className="font-medium text-gray-900">
                {selectedEvent.organizer.name}
              </span>
              {selectedEvent.organizer.isVerified && (
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
              )}
            </div>
          </div>

          {/* Event Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-sm text-gray-600">Date & Time</p>
                <p className="font-medium text-gray-900">
                  {formatDate(selectedEvent.startDate)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <MapPin className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-sm text-gray-600">Location</p>
                <p className="font-medium text-gray-900">
                  {selectedEvent.location.address}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Users className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-sm text-gray-600">Attendees</p>
                <p className="font-medium text-gray-900">
                  {selectedEvent.currentAttendees}
                  {selectedEvent.maxAttendees &&
                    ` / ${selectedEvent.maxAttendees}`}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <Tag className="h-5 w-5 text-primary-600" />
              <div>
                <p className="text-sm text-gray-600">Category</p>
                <p className="font-medium text-gray-900">
                  {selectedEvent.category}
                </p>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6 p-4 bg-primary-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Event Price</span>
              <span className="text-2xl font-bold text-primary-600">
                {formatPrice(selectedEvent.price)}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              About this event
            </h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {selectedEvent.description}
            </p>
          </div>

          {/* Tags */}
          {selectedEvent.tags.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {selectedEvent.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Requirements */}
          {selectedEvent.requirements &&
            selectedEvent.requirements.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Requirements
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {selectedEvent.requirements.map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              </div>
            )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleJoinEvent}
              disabled={isJoining || hasJoined}
              className="flex-1"
              size="lg"
            >
              {isJoining ? (
                "Joining..."
              ) : hasJoined ? (
                "✓ Joined"
              ) : selectedEvent.price > 0 ? (
                <>
                  <Ticket className="h-4 w-4 mr-2" />
                  Buy Ticket - {formatPrice(selectedEvent.price)}
                </>
              ) : (
                <>
                  <Users className="h-4 w-4 mr-2" />
                  Join Event
                </>
              )}
            </Button>

            {selectedEvent.chatRoomId && (
              <Button
                variant="outline"
                onClick={handleJoinChat}
                className="flex-1"
                size="lg"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Join Chat
              </Button>
            )}
          </div>

          {/* Secondary Actions */}
          <div className="flex justify-center space-x-4 mt-4">
            <button
              onClick={handleShare}
              className="flex items-center space-x-1 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>

            <button className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors">
              <Heart className="h-4 w-4" />
              <span>Save</span>
            </button>

            {selectedEvent.ticketUrl && (
              <a
                href={selectedEvent.ticketUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-gray-600 hover:text-primary-600 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>External Link</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
