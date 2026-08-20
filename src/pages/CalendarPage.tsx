
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import AppointmentCalendar from '@/components/calendar/AppointmentCalendar';

const CalendarPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Calendario de Citas - LegalFlow</title>
        <meta name="description" content="Gestiona y programa citas legales con nuestro sistema avanzado de calendario" />
      </Helmet>
      
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        <AppointmentCalendar />
      </main>
    </div>
  );
};

export default CalendarPage;
