import React, { useState, useMemo } from 'react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, Database, FileText, Users, Award, UserPlus, BookOpen, School, Trophy, GraduationCap } from 'lucide-react';
import { applications } from '../mockData';

const iconMap = {
  Database, FileText, Users, Award, UserPlus, BookOpen, School, Trophy, GraduationCap
};

export const ApplicationPortal = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Teacher', 'Student', 'School', 'Public'];

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           app.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="applications" className="py-20 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
            Application & Service Portal
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access all education services and systems in one place
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search applications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 text-base border-gray-200 focus:border-[#0A3D62] focus:ring-[#0A3D62]"
            />
          </div>

          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(cat => (
              <Badge
                key={cat}
                variant={selectedCategory === cat ? 'default' : 'outline'}
                className={`cursor-pointer px-5 py-2 text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#0A3D62] text-white hover:bg-[#0A3D62]/90'
                    : 'border-gray-300 text-gray-700 hover:border-[#0A3D62] hover:text-[#0A3D62]'
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        {/* Applications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredApplications.map(app => {
            const Icon = iconMap[app.icon];
            return (
              <Card
                key={app.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-200 hover:border-[#0A3D62] bg-white hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#0A3D62]/5 rounded-lg group-hover:bg-[#0A3D62] transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#0A3D62] group-hover:text-white transition-all duration-300" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#0A3D62] mb-1 text-lg">{app.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{app.description}</p>
                      <Badge variant="secondary" className="text-xs">
                        {app.category}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};