import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Phone, User, Filter } from 'lucide-react';
import { schoolsMapData } from '../mockData';

export const SchoolMap = () => {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedSchool, setSelectedSchool] = useState(null);

  const types = ['All', 'Elementary', 'Junior High', 'High School'];
  const statuses = ['All', 'Public', 'Private'];

  const filteredSchools = schoolsMapData.filter(school => {
    const matchesType = selectedType === 'All' || school.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || school.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  return (
    <section id="school-map" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
            Interactive School Map
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore schools across Ponorogo Regency
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Filters */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="font-semibold text-gray-700">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {types.map(type => (
                <Badge
                  key={type}
                  variant={selectedType === type ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 transition-all duration-300 ${
                    selectedType === type
                      ? 'bg-[#0A3D62] text-white'
                      : 'border-gray-300 text-gray-700 hover:border-[#0A3D62]'
                  }`}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {statuses.map(status => (
                <Badge
                  key={status}
                  variant={selectedStatus === status ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 transition-all duration-300 ${
                    selectedStatus === status
                      ? 'bg-[#FFC312] text-[#0A3D62]'
                      : 'border-gray-300 text-gray-700 hover:border-[#FFC312]'
                  }`}
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Badge>
              ))}
            </div>
          </div>

          {/* Map Placeholder - Illustrative SVG */}
          <div className="bg-[#F5F7FA] rounded-2xl p-8 mb-8 border-2 border-gray-200">
            <div className="aspect-video bg-white rounded-lg relative overflow-hidden shadow-inner">
              {/* Simple illustrative map */}
              <svg className="w-full h-full" viewBox="0 0 800 450">
                {/* Background */}
                <rect width="800" height="450" fill="#e0f2fe" />
                
                {/* Land area */}
                <path d="M 50 50 Q 150 30 250 60 T 450 80 T 650 100 T 750 120 L 750 400 Q 650 420 550 390 T 350 380 T 150 400 L 50 380 Z" fill="#d1fae5" stroke="#10b981" strokeWidth="2" />
                
                {/* Roads */}
                <line x1="100" y1="150" x2="700" y2="150" stroke="#94a3b8" strokeWidth="3" />
                <line x1="400" y1="50" x2="400" y2="400" stroke="#94a3b8" strokeWidth="3" />
                
                {/* School markers */}
                {filteredSchools.map((school, index) => {
                  const x = 150 + index * 130;
                  const y = 150 + (index % 2) * 120;
                  const isSelected = selectedSchool?.id === school.id;
                  
                  return (
                    <g
                      key={school.id}
                      onClick={() => setSelectedSchool(school)}
                      className="cursor-pointer"
                      transform={`translate(${x}, ${y})`}
                    >
                      <circle
                        r={isSelected ? "20" : "15"}
                        fill={school.status === 'Public' ? '#0A3D62' : '#FFC312'}
                        className="transition-all duration-300 hover:scale-110"
                      />
                      <text
                        y="35"
                        textAnchor="middle"
                        fill="#0A3D62"
                        fontSize="12"
                        fontWeight="600"
                        className="pointer-events-none"
                      >
                        {school.name.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            <div className="mt-4 flex gap-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#0A3D62]"></div>
                <span className="text-sm text-gray-600">Public School</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#FFC312]"></div>
                <span className="text-sm text-gray-600">Private School</span>
              </div>
            </div>
          </div>

          {/* School Details Card */}
          {selectedSchool && (
            <Card className="border-[#0A3D62] border-2 bg-white shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#0A3D62] mb-2">
                      {selectedSchool.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className="bg-[#0A3D62] text-white">
                        {selectedSchool.type}
                      </Badge>
                      <Badge variant="outline" className="border-[#FFC312] text-[#FFC312]">
                        {selectedSchool.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <User className="w-4 h-4" />
                        <span>Principal: {selectedSchool.principal}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>Location: {selectedSchool.lat}, {selectedSchool.lng}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSchool(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* School List */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSchools.map(school => (
              <Card
                key={school.id}
                className={`cursor-pointer transition-all duration-300 border-gray-200 hover:border-[#0A3D62] hover:shadow-lg ${
                  selectedSchool?.id === school.id ? 'border-[#0A3D62] border-2 shadow-lg' : ''
                }`}
                onClick={() => setSelectedSchool(school)}
              >
                <CardContent className="p-4">
                  <h4 className="font-semibold text-[#0A3D62] mb-2">{school.name}</h4>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {school.type}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {school.status}
                    </Badge>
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