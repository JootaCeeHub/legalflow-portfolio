
import React, { useState, useEffect } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { 
  Clock, 
  User, 
  Calendar as CalendarIcon, 
  Plus, 
  Video,
  Phone,
  MessageSquare,
  Check,
  X,
  AlertCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { format, addDays, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';

interface Appointment {
  id: string;
  title: string;
  description: string;
  date: Date;
  time: string;
  duration: number;
  type: 'consultation' | 'meeting' | 'call' | 'video';
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  client: {
    name: string;
    email: string;
    phone: string;
  };
  lawyer: {
    name: string;
    specialty: string;
  };
  location?: string;
  meetingLink?: string;
  reminders: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}

interface TimeSlot {
  time: string;
  available: boolean;
  appointment?: Appointment;
}

const AppointmentCalendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'calendar' | 'list' | 'agenda'>('calendar');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');

  // Generate time slots for the selected date
  const generateTimeSlots = (date: Date): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    const startHour = 9;
    const endHour = 18;
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const appointment = appointments.find(apt => 
          isSameDay(apt.date, date) && apt.time === time
        );
        
        slots.push({
          time,
          available: !appointment,
          appointment
        });
      }
    }
    
    return slots;
  };

  // Get appointments for selected date
  const getDayAppointments = (date: Date) => {
    return appointments.filter(apt => isSameDay(apt.date, date));
  };

  // Sample appointments data
  useEffect(() => {
    const sampleAppointments: Appointment[] = [
      {
        id: '1',
        title: 'Consulta Derecho Laboral',
        description: 'Revisión de contrato de trabajo',
        date: new Date(),
        time: '10:00',
        duration: 60,
        type: 'consultation',
        status: 'confirmed',
        client: {
          name: 'Ana Martínez',
          email: 'ana@email.com',
          phone: '+34 666 123 456'
        },
        lawyer: {
          name: 'Dr. Carlos Ruiz',
          specialty: 'Derecho Laboral'
        },
        reminders: {
          email: true,
          sms: true,
          push: true
        }
      },
      {
        id: '2',
        title: 'Reunión Societario',
        description: 'Constitución de sociedad',
        date: addDays(new Date(), 1),
        time: '15:30',
        duration: 90,
        type: 'video',
        status: 'scheduled',
        client: {
          name: 'Empresa XYZ',
          email: 'contacto@xyz.com',
          phone: '+34 91 234 5678'
        },
        lawyer: {
          name: 'Dra. María López',
          specialty: 'Derecho Mercantil'
        },
        meetingLink: 'https://meet.google.com/abc-def-ghi',
        reminders: {
          email: true,
          sms: false,
          push: true
        }
      }
    ];
    
    setAppointments(sampleAppointments);
  }, []);

  const handleBookAppointment = (formData: any) => {
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      date: selectedDate,
      time: selectedTimeSlot,
      duration: parseInt(formData.duration),
      type: formData.type,
      status: 'scheduled',
      client: {
        name: formData.clientName,
        email: formData.clientEmail,
        phone: formData.clientPhone
      },
      lawyer: {
        name: formData.lawyerName,
        specialty: formData.lawyerSpecialty
      },
      location: formData.location,
      meetingLink: formData.meetingLink,
      reminders: {
        email: formData.emailReminder,
        sms: formData.smsReminder,
        push: formData.pushReminder
      }
    };

    setAppointments(prev => [...prev, newAppointment]);
    setIsDialogOpen(false);
    toast({
      title: "Cita programada",
      description: "La cita ha sido programada exitosamente",
    });
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500';
      case 'scheduled':
        return 'bg-blue-500';
      case 'cancelled':
        return 'bg-red-500';
      case 'completed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: Appointment['type']) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'call':
        return <Phone className="w-4 h-4" />;
      case 'meeting':
        return <User className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const CalendarView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            Calendario de Citas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => date && setSelectedDate(date)}
            locale={es}
            className="rounded-md border"
            modifiers={{
              hasAppointments: (date) => getDayAppointments(date).length > 0
            }}
            modifiersStyles={{
              hasAppointments: {
                backgroundColor: 'var(--primary)',
                color: 'white'
              }
            }}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {format(selectedDate, 'dd MMMM yyyy', { locale: es })}
            </CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Nueva Cita
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Programar Nueva Cita</DialogTitle>
                </DialogHeader>
                <AppointmentForm
                  onSubmit={handleBookAppointment}
                  selectedDate={selectedDate}
                  onTimeSelect={setSelectedTimeSlot}
                />
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {generateTimeSlots(selectedDate).map((slot) => (
              <motion.div
                key={slot.time}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  slot.available
                    ? 'hover:bg-muted'
                    : 'bg-muted/50'
                }`}
                onClick={() => slot.available && setSelectedTimeSlot(slot.time)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium">{slot.time}</span>
                  </div>
                  
                  {slot.appointment ? (
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(slot.appointment.status)} text-white`}
                      >
                        {slot.appointment.status}
                      </Badge>
                      {getTypeIcon(slot.appointment.type)}
                    </div>
                  ) : (
                    <Badge variant="outline" className="text-green-600">
                      Disponible
                    </Badge>
                  )}
                </div>
                
                {slot.appointment && (
                  <div className="mt-2 text-sm text-muted-foreground">
                    <p className="font-medium">{slot.appointment.title}</p>
                    <p>{slot.appointment.client.name}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ListView = () => (
    <Card>
      <CardHeader>
        <CardTitle>Lista de Citas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <motion.div
              key={appointment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border rounded-lg p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getTypeIcon(appointment.type)}
                    <h3 className="font-semibold">{appointment.title}</h3>
                    <Badge 
                      variant="outline" 
                      className={`${getStatusColor(appointment.status)} text-white`}
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                    <div>
                      <p><strong>Fecha:</strong> {format(appointment.date, 'dd/MM/yyyy')}</p>
                      <p><strong>Hora:</strong> {appointment.time}</p>
                      <p><strong>Duración:</strong> {appointment.duration} min</p>
                    </div>
                    <div>
                      <p><strong>Cliente:</strong> {appointment.client.name}</p>
                      <p><strong>Abogado:</strong> {appointment.lawyer.name}</p>
                      <p><strong>Especialidad:</strong> {appointment.lawyer.specialty}</p>
                    </div>
                  </div>
                  
                  {appointment.description && (
                    <p className="mt-2 text-sm">{appointment.description}</p>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Calendario de Citas</h1>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'calendar' ? 'default' : 'outline'}
            onClick={() => setViewMode('calendar')}
            size="sm"
          >
            Calendario
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
            size="sm"
          >
            Lista
          </Button>
        </div>
      </div>

      {viewMode === 'calendar' ? <CalendarView /> : <ListView />}
    </div>
  );
};

// Formulario para crear citas
const AppointmentForm: React.FC<{
  onSubmit: (data: any) => void;
  selectedDate: Date;
  onTimeSelect: (time: string) => void;
}> = ({ onSubmit, selectedDate, onTimeSelect }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '60',
    type: 'consultation',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    lawyerName: '',
    lawyerSpecialty: '',
    location: '',
    meetingLink: '',
    emailReminder: true,
    smsReminder: false,
    pushReminder: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title">Título de la cita</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="type">Tipo de cita</Label>
          <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consultation">Consulta</SelectItem>
              <SelectItem value="meeting">Reunión</SelectItem>
              <SelectItem value="call">Llamada</SelectItem>
              <SelectItem value="video">Videollamada</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="clientName">Nombre del cliente</Label>
          <Input
            id="clientName"
            value={formData.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="clientEmail">Email</Label>
          <Input
            id="clientEmail"
            type="email"
            value={formData.clientEmail}
            onChange={(e) => handleChange('clientEmail', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="clientPhone">Teléfono</Label>
          <Input
            id="clientPhone"
            value={formData.clientPhone}
            onChange={(e) => handleChange('clientPhone', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="lawyerName">Abogado asignado</Label>
          <Input
            id="lawyerName"
            value={formData.lawyerName}
            onChange={(e) => handleChange('lawyerName', e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="duration">Duración (minutos)</Label>
          <Select value={formData.duration} onValueChange={(value) => handleChange('duration', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">30 minutos</SelectItem>
              <SelectItem value="60">1 hora</SelectItem>
              <SelectItem value="90">1.5 horas</SelectItem>
              <SelectItem value="120">2 horas</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline">
          Cancelar
        </Button>
        <Button type="submit">
          Programar Cita
        </Button>
      </div>
    </form>
  );
};

export default AppointmentCalendar;
