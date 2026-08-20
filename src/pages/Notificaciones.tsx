
import { motion } from "framer-motion";
import { Bell, FileText, Clock, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";

const Notificaciones = () => {
  const notifications = [
    {
      id: 1,
      type: "document",
      title: "Documento pendiente de firma",
      description: "El contrato de servicios requiere tu firma electrónica",
      time: "Hace 5 minutos",
      icon: FileText,
      status: "urgent",
    },
    {
      id: 2,
      type: "deadline",
      title: "Fecha límite próxima",
      description: "El trámite de registro de marca vence en 3 días",
      time: "Hace 2 horas",
      icon: Calendar,
      status: "warning",
    },
    {
      id: 3,
      type: "process",
      title: "Trámite actualizado",
      description: "Tu licencia de actividad ha sido aprobada",
      time: "Hace 1 día",
      icon: Clock,
      status: "success",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">Notificaciones</h1>
            </div>
            <button className="text-sm text-primary hover:underline">
              Marcar todas como leídas
            </button>
          </div>

          <div className="space-y-4">
            {notifications.map((notification) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-full ${
                    notification.status === "urgent" ? "bg-red-100 text-red-600" :
                    notification.status === "warning" ? "bg-yellow-100 text-yellow-600" :
                    "bg-green-100 text-green-600"
                  }`}>
                    <notification.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-gray-900">{notification.title}</h3>
                      <span className="text-xs text-gray-500">{notification.time}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">{notification.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Notificaciones;
