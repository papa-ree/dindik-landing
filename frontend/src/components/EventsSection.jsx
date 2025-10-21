import React from 'react';
import { Card, CardContent } from './ui/card';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';
import { eventsData } from '../mockData';

export const EventsSection = () => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const getMonthDay = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString('id-ID', { month: 'short' })
    };
  };

  return (
    <section id="events" className="py-20 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
            Events & Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Important dates and upcoming educational activities
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {eventsData.map((event, index) => {
            const { day, month } = getMonthDay(event.date);
            return (
              <Card
                key={event.id}
                className="group hover:shadow-lg transition-all duration-300 border-gray-200 hover:border-[#0A3D62] bg-white"
              >
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    {/* Date Badge */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-[#0A3D62] text-white rounded-lg flex flex-col items-center justify-center group-hover:bg-[#FFC312] group-hover:text-[#0A3D62] transition-all duration-300">
                        <span className="text-2xl font-bold">{day}</span>
                        <span className="text-xs uppercase font-semibold">{month}</span>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#0A3D62] mb-2 group-hover:text-[#FFC312] transition-colors duration-300">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 mb-3">
                        {event.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{formatDate(event.date)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button className="text-[#0A3D62] font-semibold hover:text-[#FFC312] transition-colors duration-300 inline-flex items-center gap-2 text-lg">
            View Academic Calendar
            <CalendarIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};