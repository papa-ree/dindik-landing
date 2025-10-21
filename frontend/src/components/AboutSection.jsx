import React from 'react';
import { Card, CardContent } from './ui/card';
import { Quote } from 'lucide-react';
import { leadershipData, statisticsData, testimonialsData } from '../mockData';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Leadership */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
              About & Leadership
            </h2>
          </div>

          <Card className="border-gray-200 bg-white shadow-lg">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-shrink-0">
                  <img
                    src={leadershipData.image}
                    alt={leadershipData.name}
                    className="w-48 h-48 rounded-lg object-cover shadow-md"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-[#0A3D62] mb-2">
                    {leadershipData.name}
                  </h3>
                  <p className="text-[#FFC312] font-semibold mb-4">
                    {leadershipData.position}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {leadershipData.message}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statisticsData.map((stat, index) => (
              <Card
                key={index}
                className="text-center border-gray-200 bg-white hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="text-4xl md:text-5xl font-bold text-[#0A3D62] mb-2">
                    {stat.value.toLocaleString()}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
              Achievements & Testimonials
            </h2>
            <p className="text-lg text-gray-600">
              Voices from our education community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map(testimonial => (
              <Card
                key={testimonial.id}
                className="border-gray-200 bg-white hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <Quote className="w-10 h-10 text-[#FFC312] mb-4" />
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {testimonial.message}
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-[#0A3D62]">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                      <div className="text-xs text-gray-400">{testimonial.school}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};