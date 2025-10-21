import React from 'react';
import { Card, CardContent } from './ui/card';
import { ArrowRight } from 'lucide-react';
import { programsData } from '../mockData';

export const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0A3D62] mb-4">
            Featured Programs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Innovative initiatives driving educational excellence in Ponorogo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programsData.map(program => (
            <Card
              key={program.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-200 hover:border-[#0A3D62] bg-white"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/90 via-[#0A3D62]/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {program.description}
                  </p>
                  <div className="mt-4 inline-flex items-center text-[#FFC312] font-semibold group-hover:gap-2 transition-all duration-300">
                    Learn more
                    <ArrowRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};