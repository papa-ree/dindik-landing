import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, ArrowRight } from 'lucide-react';
import { newsData } from '../mockData';

export const NewsSection = () => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Policy: 'bg-blue-100 text-blue-800 border-blue-200',
      Activity: 'bg-green-100 text-green-800 border-green-200',
      Innovation: 'bg-purple-100 text-purple-800 border-purple-200',
      Achievement: 'bg-amber-100 text-amber-800 border-amber-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <section id="news" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
            Education News & Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest developments in Ponorogo education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-10">
          {newsData.map(news => (
            <Card
              key={news.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-200 hover:border-[#0A3D62]"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={`${getCategoryColor(news.category)} border`}>
                    {news.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(news.date)}</span>
                </div>
                <h3 className="font-bold text-[#0A3D62] mb-3 text-lg line-clamp-2 group-hover:text-[#FFC312] transition-colors duration-300">
                  {news.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                  {news.excerpt}
                </p>
                <span className="text-[#0A3D62] text-sm font-semibold inline-flex items-center group-hover:text-[#FFC312] transition-colors duration-300">
                  Read more
                  <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="border-[#0A3D62] text-[#0A3D62] hover:bg-[#0A3D62] hover:text-white transition-all duration-300"
          >
            See All News
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};