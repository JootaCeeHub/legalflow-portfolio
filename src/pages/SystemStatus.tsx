
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import SystemStatusDashboard from '@/components/system/SystemStatusDashboard';

const SystemStatus: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Estado del Sistema - LegalFlow</title>
        <meta name="description" content="Dashboard de monitoreo y estado del sistema LegalFlow" />
      </Helmet>
      
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
        <SystemStatusDashboard />
      </main>
    </div>
  );
};

export default SystemStatus;
