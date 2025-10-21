import React, { useEffect, useState } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ApplicationPortal } from './components/ApplicationPortal';
import { NewsSection } from './components/NewsSection';
import { EventsSection } from './components/EventsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { AboutSection } from './components/AboutSection';
import { SchoolMap } from './components/SchoolMap';
import { Footer } from './components/Footer';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-[#0E141B] transition-colors duration-300">
        <Header />
        <main className="pt-20">
          <Hero />
          <ApplicationPortal />
          <NewsSection />
          <EventsSection />
          <ProgramsSection />
          <AboutSection />
          <SchoolMap />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;