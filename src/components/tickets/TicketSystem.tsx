
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Ticket, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  User, 
  MessageSquare,
  FileText,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Edit,
  Trash2,
  Archive,
  Tag,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TicketComment {
  id: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    role: 'client' | 'lawyer' | 'admin';
  };
  timestamp: Date;
  attachments?: string[];
  isInternal?: boolean;
}

interface TicketCase {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'pending' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'legal_consultation' | 'document_review' | 'court_case' | 'contract' | 'other';
  client: {
    name: string;
    email: string;
    phone: string;
    company?: string;
  };
  assignedLawyer?: {
    name: string;
    email: string;
    specialty: string;
  };
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  tags: string[];
  comments: TicketComment[];
  attachments: string[];
  estimatedHours?: number;
  actualHours?: number;
  billableHours?: number;
}

const TicketSystem: React.FC = () => {
  const [tickets, setTickets] = useState<TicketCase[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<TicketCase[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<TicketCase | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Sample tickets data
  useEffect(() => {
    const sampleTickets: TicketCase[] = [
      {
        id: 'TC001',
        title: 'Revisión de Contrato Laboral',
        description: 'Necesito revisar las cláusulas de un contrato de trabajo antes de firmarlo. Hay algunas condiciones que no me quedan claras.',
        status: 'open',
        priority: 'medium',
        category: 'contract',
        client: {
          name: 'Ana Martínez',
          email: 'ana.martinez@email.com',
          phone: '+34 666 123 456',
          company: 'TechCorp S.L.'
        },
        assignedLawyer: {
          name: 'Dr. Carlos Ruiz',
          email: 'carlos.ruiz@legalflow.com',
          specialty: 'Derecho Laboral'
        },
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-16'),
        dueDate: new Date('2024-01-20'),
        tags: ['contrato', 'laboral', 'urgente'],
        comments: [
          {
            id: 'c1',
            content: 'He recibido su consulta. Necesitaré revisar el documento completo para poder asesorarle adecuadamente.',
            author: {
              name: 'Dr. Carlos Ruiz',
              avatar: '/placeholder.svg',
              role: 'lawyer'
            },
            timestamp: new Date('2024-01-16T10:30:00'),
            isInternal: false
          }
        ],
        attachments: ['contrato_laboral.pdf'],
        estimatedHours: 2,
        actualHours: 0.5,
        billableHours: 0.5
      },
      {
        id: 'TC002',
        title: 'Constitución de Sociedad',
        description: 'Quiero constituir una sociedad limitada para mi nuevo negocio. Necesito asesoramiento completo sobre el proceso.',
        status: 'in_progress',
        priority: 'high',
        category: 'legal_consultation',
        client: {
          name: 'Miguel García',
          email: 'miguel.garcia@email.com',
          phone: '+34 677 234 567'
        },
        assignedLawyer: {
          name: 'Dra. María López',
          email: 'maria.lopez@legalflow.com',
          specialty: 'Derecho Mercantil'
        },
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-17'),
        dueDate: new Date('2024-01-25'),
        tags: ['sociedad', 'mercantil', 'constitución'],
        comments: [
          {
            id: 'c2',
            content: 'Estamos preparando toda la documentación necesaria. En breve le enviaré el borrador de los estatutos.',
            author: {
              name: 'Dra. María López',
              avatar: '/placeholder.svg',
              role: 'lawyer'
            },
            timestamp: new Date('2024-01-17T14:20:00'),
            isInternal: false
          }
        ],
        attachments: ['estatutos_borrador.pdf', 'requisitos_constitucion.pdf'],
        estimatedHours: 8,
        actualHours: 4,
        billableHours: 4
      },
      {
        id: 'TC003',
        title: 'Demanda por Impago',
        description: 'Un cliente no ha pagado una factura de 15.000€. Necesito iniciar acciones legales.',
        status: 'pending',
        priority: 'urgent',
        category: 'court_case',
        client: {
          name: 'Empresa XYZ S.A.',
          email: 'legal@xyz.com',
          phone: '+34 91 234 5678'
        },
        assignedLawyer: {
          name: 'Dr. Antonio Fernández',
          email: 'antonio.fernandez@legalflow.com',
          specialty: 'Derecho Civil'
        },
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-18'),
        dueDate: new Date('2024-01-22'),
        tags: ['demanda', 'impago', 'civil'],
        comments: [
          {
            id: 'c3',
            content: 'Estamos esperando documentación adicional del cliente para proceder con la demanda.',
            author: {
              name: 'Dr. Antonio Fernández',
              avatar: '/placeholder.svg',
              role: 'lawyer'
            },
            timestamp: new Date('2024-01-18T09:15:00'),
            isInternal: true
          }
        ],
        attachments: ['factura_impagada.pdf', 'comunicaciones_cliente.pdf'],
        estimatedHours: 12,
        actualHours: 6,
        billableHours: 6
      }
    ];

    setTickets(sampleTickets);
    setFilteredTickets(sampleTickets);
  }, []);

  // Filter tickets based on search and filters
  useEffect(() => {
    let filtered = tickets;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(ticket =>
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(ticket => ticket.status === statusFilter);
    }

    // Priority filter
    if (priorityFilter !== 'all') {
      filtered = filtered.filter(ticket => ticket.priority === priorityFilter);
    }

    setFilteredTickets(filtered);
  }, [tickets, searchTerm, statusFilter, priorityFilter]);

  const getStatusColor = (status: TicketCase['status']) => {
    switch (status) {
      case 'open':
        return 'bg-blue-500';
      case 'in_progress':
        return 'bg-yellow-500';
      case 'pending':
        return 'bg-orange-500';
      case 'resolved':
        return 'bg-green-500';
      case 'closed':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPriorityColor = (priority: TicketCase['priority']) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'urgent':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: TicketCase['status']) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="w-4 h-4" />;
      case 'in_progress':
        return <Clock className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
      case 'closed':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const handleCreateTicket = (formData: any) => {
    const newTicket: TicketCase = {
      id: `TC${String(tickets.length + 1).padStart(3, '0')}`,
      title: formData.title,
      description: formData.description,
      status: 'open',
      priority: formData.priority,
      category: formData.category,
      client: {
        name: formData.clientName,
        email: formData.clientEmail,
        phone: formData.clientPhone,
        company: formData.clientCompany
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      tags: formData.tags.split(',').map((tag: string) => tag.trim()),
      comments: [],
      attachments: [],
      estimatedHours: formData.estimatedHours ? parseInt(formData.estimatedHours) : undefined
    };

    setTickets(prev => [...prev, newTicket]);
    setIsCreateDialogOpen(false);
    toast({
      title: "Ticket creado",
      description: `El ticket ${newTicket.id} ha sido creado exitosamente`,
    });
  };

  const handleViewTicket = (ticket: TicketCase) => {
    setSelectedTicket(ticket);
    setIsViewDialogOpen(true);
  };

  const handleAddComment = (ticketId: string, comment: string) => {
    setTickets(prev => prev.map(ticket => {
      if (ticket.id === ticketId) {
        const newComment: TicketComment = {
          id: `c${Date.now()}`,
          content: comment,
          author: {
            name: 'Usuario Actual',
            role: 'client'
          },
          timestamp: new Date(),
          isInternal: false
        };
        return {
          ...ticket,
          comments: [...ticket.comments, newComment],
          updatedAt: new Date()
        };
      }
      return ticket;
    }));
  };

  const TicketGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredTickets.map((ticket) => (
        <motion.div
          key={ticket.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="cursor-pointer" onClick={() => handleViewTicket(ticket)}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(ticket.status)}
                  <Badge variant="outline" className={`text-xs ${getStatusColor(ticket.status)} text-white`}>
                    {ticket.status.replace('_', ' ')}
                  </Badge>
                </div>
                <Badge className={`text-xs ${getPriorityColor(ticket.priority)}`}>
                  {ticket.priority}
                </Badge>
              </div>
              <CardTitle className="text-lg">{ticket.title}</CardTitle>
              <p className="text-sm text-muted-foreground">#{ticket.id}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {ticket.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>{ticket.client.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{format(ticket.createdAt, 'dd/MM/yyyy')}</span>
                </div>
              </div>
              
              {ticket.assignedLawyer && (
                <div className="flex items-center space-x-2">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="text-xs">
                      {ticket.assignedLawyer.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-muted-foreground">
                    {ticket.assignedLawyer.name}
                  </span>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <MessageSquare className="w-3 h-3" />
                  <span className="text-xs">{ticket.comments.length}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FileText className="w-3 h-3" />
                  <span className="text-xs">{ticket.attachments.length}</span>
                </div>
                {ticket.dueDate && (
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">
                      {format(ticket.dueDate, 'dd/MM')}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );

  const TicketList = () => (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y">
          {filteredTickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-4 hover:bg-muted/50 cursor-pointer"
              onClick={() => handleViewTicket(ticket)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(ticket.status)}
                    <Badge variant="outline" className={`text-xs ${getStatusColor(ticket.status)} text-white`}>
                      {ticket.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold">{ticket.title}</h3>
                      <Badge className={`text-xs ${getPriorityColor(ticket.priority)}`}>
                        {ticket.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      #{ticket.id} • {ticket.client.name}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="w-3 h-3" />
                    <span>{ticket.comments.length}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3" />
                    <span>{format(ticket.createdAt, 'dd/MM/yyyy')}</span>
                  </div>
                  {ticket.assignedLawyer && (
                    <div className="flex items-center space-x-1">
                      <Avatar className="w-5 h-5">
                        <AvatarFallback className="text-xs">
                          {ticket.assignedLawyer.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs">{ticket.assignedLawyer.name}</span>
                    </div>
                  )}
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Ticket className="w-6 h-6" />
          <h1 className="text-3xl font-bold">Sistema de Tickets</h1>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Ticket</DialogTitle>
            </DialogHeader>
            <CreateTicketForm onSubmit={handleCreateTicket} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-64">
          <Input
            placeholder="Buscar tickets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos los estados</SelectItem>
            <SelectItem value="open">Abierto</SelectItem>
            <SelectItem value="in_progress">En progreso</SelectItem>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="resolved">Resuelto</SelectItem>
            <SelectItem value="closed">Cerrado</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Prioridad" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las prioridades</SelectItem>
            <SelectItem value="low">Baja</SelectItem>
            <SelectItem value="medium">Media</SelectItem>
            <SelectItem value="high">Alta</SelectItem>
            <SelectItem value="urgent">Urgente</SelectItem>
          </SelectContent>
        </Select>
        
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            Lista
          </Button>
        </div>
      </div>

      {/* Tickets Display */}
      {viewMode === 'grid' ? <TicketGrid /> : <TicketList />}

      {/* Ticket Detail Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl">
          {selectedTicket && (
            <TicketDetailView 
              ticket={selectedTicket} 
              onAddComment={handleAddComment}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Componente para crear tickets
const CreateTicketForm: React.FC<{ onSubmit: (data: any) => void }> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'legal_consultation',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    clientCompany: '',
    dueDate: '',
    tags: '',
    estimatedHours: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Título del ticket</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="priority">Prioridad</Label>
          <Select value={formData.priority} onValueChange={(value) => handleChange('priority', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Baja</SelectItem>
              <SelectItem value="medium">Media</SelectItem>
              <SelectItem value="high">Alta</SelectItem>
              <SelectItem value="urgent">Urgente</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="category">Categoría</Label>
          <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="legal_consultation">Consulta Legal</SelectItem>
              <SelectItem value="document_review">Revisión de Documentos</SelectItem>
              <SelectItem value="court_case">Caso Judicial</SelectItem>
              <SelectItem value="contract">Contrato</SelectItem>
              <SelectItem value="other">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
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
          <Label htmlFor="clientEmail">Email del cliente</Label>
          <Input
            id="clientEmail"
            type="email"
            value={formData.clientEmail}
            onChange={(e) => handleChange('clientEmail', e.target.value)}
            required
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline">
          Cancelar
        </Button>
        <Button type="submit">
          Crear Ticket
        </Button>
      </div>
    </form>
  );
};

// Componente para ver detalles del ticket
const TicketDetailView: React.FC<{ 
  ticket: TicketCase; 
  onAddComment: (ticketId: string, comment: string) => void 
}> = ({ ticket, onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (newComment.trim()) {
      onAddComment(ticket.id, newComment);
      setNewComment('');
    }
  };

  return (
    <div className="space-y-6">
      <DialogHeader>
        <DialogTitle className="flex items-center space-x-2">
          <span>{ticket.title}</span>
          <Badge variant="outline" className={`${getStatusColor(ticket.status)} text-white`}>
            {ticket.status.replace('_', ' ')}
          </Badge>
        </DialogTitle>
        <p className="text-sm text-muted-foreground">#{ticket.id}</p>
      </DialogHeader>

      <Tabs defaultValue="details" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Detalles</TabsTrigger>
          <TabsTrigger value="comments">Comentarios</TabsTrigger>
          <TabsTrigger value="attachments">Archivos</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Información del Cliente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Nombre:</strong> {ticket.client.name}</p>
                <p><strong>Email:</strong> {ticket.client.email}</p>
                <p><strong>Teléfono:</strong> {ticket.client.phone}</p>
                {ticket.client.company && (
                  <p><strong>Empresa:</strong> {ticket.client.company}</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Información del Caso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Prioridad:</strong> {ticket.priority}</p>
                <p><strong>Categoría:</strong> {ticket.category}</p>
                <p><strong>Creado:</strong> {format(ticket.createdAt, 'dd/MM/yyyy HH:mm')}</p>
                <p><strong>Actualizado:</strong> {format(ticket.updatedAt, 'dd/MM/yyyy HH:mm')}</p>
                {ticket.dueDate && (
                  <p><strong>Fecha límite:</strong> {format(ticket.dueDate, 'dd/MM/yyyy')}</p>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{ticket.description}</p>
            </CardContent>
          </Card>

          {ticket.assignedLawyer && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Abogado Asignado</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p><strong>Nombre:</strong> {ticket.assignedLawyer.name}</p>
                <p><strong>Email:</strong> {ticket.assignedLawyer.email}</p>
                <p><strong>Especialidad:</strong> {ticket.assignedLawyer.specialty}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="comments" className="space-y-4">
          <div className="space-y-4 max-h-64 overflow-y-auto">
            {ticket.comments.map((comment) => (
              <div key={comment.id} className="flex space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={comment.author.avatar} />
                  <AvatarFallback>
                    {comment.author.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm">{comment.author.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {comment.author.role}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {format(comment.timestamp, 'dd/MM/yyyy HH:mm')}
                    </span>
                  </div>
                  <p className="text-sm mt-1">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex space-x-2">
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Añadir comentario..."
              rows={3}
              className="flex-1"
            />
            <Button onClick={handleAddComment} disabled={!newComment.trim()}>
              Enviar
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="attachments" className="space-y-4">
          <div className="space-y-2">
            {ticket.attachments.map((attachment, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 border rounded">
                <FileText className="w-4 h-4" />
                <span className="text-sm">{attachment}</span>
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Helper function (duplicated for use in TicketDetailView)
const getStatusColor = (status: TicketCase['status']) => {
  switch (status) {
    case 'open':
      return 'bg-blue-500';
    case 'in_progress':
      return 'bg-yellow-500';
    case 'pending':
      return 'bg-orange-500';
    case 'resolved':
      return 'bg-green-500';
    case 'closed':
      return 'bg-gray-500';
    default:
      return 'bg-gray-500';
  }
};

export default TicketSystem;
