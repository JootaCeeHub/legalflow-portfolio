
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import TicketSystem from '@/components/tickets/TicketSystem';

const TicketsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Sistema de Tickets - LegalFlow</title>
        <meta name="description" content="Gestiona casos y tickets legales con nuestro sistema avanzado de seguimiento" />
      </Helmet>
      
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        <TicketSystem />
      </main>
    </div>
  );
};

export default TicketsPage;
