import React, { createContext, useContext, useState, useEffect } from 'react';
import { auditLogService } from '@/services/auditLog/auditLogService';

export type Locale = 'es' | 'en' | 'pt' | 'fr';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, params?: Record<string, string>) => string;
  formatDate: (date: Date) => string;
  formatCurrency: (amount: number, currency?: string) => string;
  formatNumber: (number: number) => string;
  formatTime: (date: Date) => string;
  formatRelativeTime: (date: Date) => string;
  isRTL: boolean;
  availableLocales: Locale[];
  getLocalizedPath: (path: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};

// Enhanced translation dictionaries with more comprehensive translations
const translations: Record<Locale, Record<string, string>> = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.services': 'Servicios',
    'nav.about': 'Nosotros',
    'nav.contact': 'Contacto',
    'nav.dashboard': 'Panel',
    'nav.documents': 'Documentos',
    'nav.calendar': 'Calendario',
    'nav.settings': 'Configuración',
    'nav.help': 'Ayuda',
    'nav.logout': 'Cerrar sesión',
    'nav.login': 'Iniciar sesión',
    'nav.register': 'Registrarse',
    
    // Hero section
    'hero.title': 'Plataforma integral de Servicios Jurídicos Digitales',
    'hero.subtitle': 'Optimice su gestión legal con tecnología avanzada. Acceda a herramientas digitales, asesoramiento especializado y soluciones personalizadas para cada necesidad jurídica.',
    'hero.cta.primary': 'Explorar Servicios',
    'hero.cta.secondary': 'Conocer más',
    
    // Contact form
    'contact.form.title': 'Envíenos un mensaje',
    'contact.form.name': 'Nombre completo',
    'contact.form.email': 'Correo electrónico',
    'contact.form.phone': 'Teléfono',
    'contact.form.subject': 'Asunto',
    'contact.form.message': 'Mensaje',
    'contact.form.submit': 'Enviar mensaje',
    'contact.form.sending': 'Enviando...',
    'contact.form.success': 'Mensaje enviado correctamente',
    'contact.form.error': 'Error al enviar el mensaje',
    
    // Features
    'features.documents.title': 'Gestión de Documentos',
    'features.documents.description': 'Automatización inteligente con tecnología de análisis avanzado para la creación, revisión y validación de documentos legales con asistencia de IA.',
    'features.express.title': 'Trámites Express',
    'features.express.description': 'Acelere sus procesos administrativos y jurídicos con asistencia en tiempo real, seguimiento digital y notificaciones automatizadas en cada etapa.',
    'features.security.title': 'Seguridad Garantizada',
    'features.security.description': 'Protección integral de datos y documentos mediante cifrado de nivel bancario, validación biométrica y cumplimiento con regulaciones internacionales.',
    
    // Theme
    'theme.light': 'Modo claro',
    'theme.dark': 'Modo oscuro',
    'theme.system': 'Sistema',
    
    // Common UI
    'common.loading': 'Cargando...',
    'common.error': 'Error',
    'common.success': 'Éxito',
    'common.cancel': 'Cancelar',
    'common.confirm': 'Confirmar',
    'common.save': 'Guardar',
    'common.edit': 'Editar',
    'common.delete': 'Eliminar',
    'common.view': 'Ver',
    'common.download': 'Descargar',
    'common.upload': 'Subir',
    'common.search': 'Buscar',
    'common.filter': 'Filtrar',
    'common.sort': 'Ordenar',
    'common.refresh': 'Actualizar',
    'common.close': 'Cerrar',
    'common.next': 'Siguiente',
    'common.previous': 'Anterior',
    'common.yes': 'Sí',
    'common.no': 'No',
    
    // Dashboard
    'dashboard.welcome': 'Bienvenido',
    'dashboard.overview': 'Resumen',
    'dashboard.recent': 'Reciente',
    'dashboard.notifications': 'Notificaciones',
    'dashboard.tasks': 'Tareas',
    'dashboard.calendar': 'Calendario',
    'dashboard.documents': 'Documentos',
    'dashboard.analytics': 'Análisis',
    
    // Authentication
    'auth.login': 'Iniciar sesión',
    'auth.register': 'Registrarse',
    'auth.logout': 'Cerrar sesión',
    'auth.password': 'Contraseña',
    'auth.email': 'Correo electrónico',
    'auth.forgot_password': 'Olvidé mi contraseña',
    'auth.remember_me': 'Recordarme',
    'auth.login_success': 'Sesión iniciada correctamente',
    'auth.login_error': 'Error al iniciar sesión',
    'auth.register_success': 'Registro exitoso',
    'auth.register_error': 'Error en el registro',
    
    // Validation
    'validation.required': 'Este campo es obligatorio',
    'validation.email': 'Ingrese un email válido',
    'validation.min_length': 'Mínimo {{min}} caracteres',
    'validation.max_length': 'Máximo {{max}} caracteres',
    'validation.password_mismatch': 'Las contraseñas no coinciden',
    
    // Time
    'time.now': 'Ahora',
    'time.today': 'Hoy',
    'time.yesterday': 'Ayer',
    'time.tomorrow': 'Mañana',
    'time.minutes_ago': 'hace {{minutes}} minutos',
    'time.hours_ago': 'hace {{hours}} horas',
    'time.days_ago': 'hace {{days}} días',
    
    // Reports
    'reports.title': 'Reportes',
    'reports.generate': 'Generar reporte',
    'reports.analytics': 'Reporte de análisis',
    'reports.audit': 'Reporte de auditoría',
    'reports.performance': 'Reporte de rendimiento',
    'reports.export': 'Exportar',
    'reports.schedule': 'Programar',
    
    // Settings
    'settings.general': 'General',
    'settings.security': 'Seguridad',
    'settings.notifications': 'Notificaciones',
    'settings.appearance': 'Apariencia',
    'settings.privacy': 'Privacidad',
    'settings.language': 'Idioma',
    'settings.timezone': 'Zona horaria',
    
    // Errors
    'error.generic': 'Ha ocurrido un error',
    'error.network': 'Error de conexión',
    'error.timeout': 'Tiempo de espera agotado',
    'error.unauthorized': 'No autorizado',
    'error.forbidden': 'Prohibido',
    'error.not_found': 'No encontrado',
    'error.server': 'Error del servidor',
    'error.validation': 'Error de validación',
    'error.file_too_large': 'Archivo demasiado grande',
    'error.file_invalid': 'Archivo inválido',
    
    // File management
    'file.upload': 'Subir archivo',
    'file.download': 'Descargar archivo',
    'file.delete': 'Eliminar archivo',
    'file.rename': 'Renombrar archivo',
    'file.size': 'Tamaño',
    'file.type': 'Tipo',
    'file.modified': 'Modificado',
    'file.created': 'Creado'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.dashboard': 'Dashboard',
    'nav.documents': 'Documents',
    'nav.calendar': 'Calendar',
    'nav.settings': 'Settings',
    'nav.help': 'Help',
    'nav.logout': 'Logout',
    'nav.login': 'Login',
    'nav.register': 'Register',
    
    // Hero section
    'hero.title': 'Comprehensive Digital Legal Services Platform',
    'hero.subtitle': 'Optimize your legal management with advanced technology. Access digital tools, specialized advice and personalized solutions for every legal need.',
    'hero.cta.primary': 'Explore Services',
    'hero.cta.secondary': 'Learn more',
    
    // Contact form
    'contact.form.title': 'Send us a message',
    'contact.form.name': 'Full name',
    'contact.form.email': 'Email address',
    'contact.form.phone': 'Phone',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send message',
    'contact.form.sending': 'Sending...',
    'contact.form.success': 'Message sent successfully',
    'contact.form.error': 'Error sending message',
    
    // Features
    'features.documents.title': 'Document Management',
    'features.documents.description': 'Intelligent automation with advanced analysis technology for creating, reviewing and validating legal documents with AI assistance.',
    'features.express.title': 'Express Procedures',
    'features.express.description': 'Accelerate your administrative and legal processes with real-time assistance, digital tracking and automated notifications at every stage.',
    'features.security.title': 'Guaranteed Security',
    'features.security.description': 'Comprehensive data and document protection through bank-level encryption, biometric validation and compliance with international regulations.',
    
    // Theme
    'theme.light': 'Light mode',
    'theme.dark': 'Dark mode',
    'theme.system': 'System',
    
    // Common UI
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.save': 'Save',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.view': 'View',
    'common.download': 'Download',
    'common.upload': 'Upload',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.refresh': 'Refresh',
    'common.close': 'Close',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.yes': 'Yes',
    'common.no': 'No',
    
    // Dashboard
    'dashboard.welcome': 'Welcome',
    'dashboard.overview': 'Overview',
    'dashboard.recent': 'Recent',
    'dashboard.notifications': 'Notifications',
    'dashboard.tasks': 'Tasks',
    'dashboard.calendar': 'Calendar',
    'dashboard.documents': 'Documents',
    'dashboard.analytics': 'Analytics',
    
    // Authentication
    'auth.login': 'Login',
    'auth.register': 'Register',
    'auth.logout': 'Logout',
    'auth.password': 'Password',
    'auth.email': 'Email',
    'auth.forgot_password': 'Forgot password',
    'auth.remember_me': 'Remember me',
    'auth.login_success': 'Login successful',
    'auth.login_error': 'Login error',
    'auth.register_success': 'Registration successful',
    'auth.register_error': 'Registration error',
    
    // Validation
    'validation.required': 'This field is required',
    'validation.email': 'Please enter a valid email',
    'validation.min_length': 'Minimum {{min}} characters',
    'validation.max_length': 'Maximum {{max}} characters',
    'validation.password_mismatch': 'Passwords do not match',
    
    // Time
    'time.now': 'Now',
    'time.today': 'Today',
    'time.yesterday': 'Yesterday',
    'time.tomorrow': 'Tomorrow',
    'time.minutes_ago': '{{minutes}} minutes ago',
    'time.hours_ago': '{{hours}} hours ago',
    'time.days_ago': '{{days}} days ago',
    
    // Reports
    'reports.title': 'Reports',
    'reports.generate': 'Generate report',
    'reports.analytics': 'Analytics report',
    'reports.audit': 'Audit report',
    'reports.performance': 'Performance report',
    'reports.export': 'Export',
    'reports.schedule': 'Schedule',
    
    // Settings
    'settings.general': 'General',
    'settings.security': 'Security',
    'settings.notifications': 'Notifications',
    'settings.appearance': 'Appearance',
    'settings.privacy': 'Privacy',
    'settings.language': 'Language',
    'settings.timezone': 'Timezone',
    
    // Errors
    'error.generic': 'An error occurred',
    'error.network': 'Network error',
    'error.timeout': 'Request timeout',
    'error.unauthorized': 'Unauthorized',
    'error.forbidden': 'Forbidden',
    'error.not_found': 'Not found',
    'error.server': 'Server error',
    'error.validation': 'Validation error',
    'error.file_too_large': 'File too large',
    'error.file_invalid': 'Invalid file',
    
    // File management
    'file.upload': 'Upload file',
    'file.download': 'Download file',
    'file.delete': 'Delete file',
    'file.rename': 'Rename file',
    'file.size': 'Size',
    'file.type': 'Type',
    'file.modified': 'Modified',
    'file.created': 'Created'
  },
  pt: {
    'nav.home': 'Início',
    'nav.services': 'Serviços',
    'nav.about': 'Sobre',
    'nav.contact': 'Contato',
    'nav.dashboard': 'Painel',
    'nav.documents': 'Documentos',
    'nav.calendar': 'Calendário',
    'nav.settings': 'Configurações',
    'nav.help': 'Ajuda',
    'nav.logout': 'Sair',
    'nav.login': 'Entrar',
    'nav.register': 'Registrar',
    
    'hero.title': 'Plataforma Integral de Serviços Jurídicos Digitais',
    'hero.subtitle': 'Otimize sua gestão legal com tecnologia avançada. Acesse ferramentas digitais, consultoria especializada e soluções personalizadas para cada necessidade jurídica.',
    'hero.cta.primary': 'Explorar Serviços',
    'hero.cta.secondary': 'Saber mais',
    
    'contact.form.title': 'Envie-nos uma mensagem',
    'contact.form.name': 'Nome completo',
    'contact.form.email': 'Endereço de email',
    'contact.form.phone': 'Telefone',
    'contact.form.subject': 'Assunto',
    'contact.form.message': 'Mensagem',
    'contact.form.submit': 'Enviar mensagem',
    'contact.form.sending': 'Enviando...',
    'contact.form.success': 'Mensagem enviada com sucesso',
    'contact.form.error': 'Erro ao enviar mensagem',
    
    'features.documents.title': 'Gestão de Documentos',
    'features.documents.description': 'Automação inteligente com tecnologia de análise avançada para criação, revisão e validação de documentos legais com assistência de IA.',
    'features.express.title': 'Procedimentos Express',
    'features.express.description': 'Acelere seus processos administrativos e jurídicos com assistência em tempo real, rastreamento digital e notificações automatizadas em cada etapa.',
    'features.security.title': 'Segurança Garantida',
    'features.security.description': 'Proteção integral de dados e documentos através de criptografia de nível bancário, validação biométrica e conformidade com regulamentações internacionais.',
    
    'theme.light': 'Modo claro',
    'theme.dark': 'Modo escuro',
    'theme.system': 'Sistema',
    
    'common.loading': 'Carregando...',
    'common.error': 'Erro',
    'common.success': 'Sucesso',
    'common.cancel': 'Cancelar',
    'common.confirm': 'Confirmar',
    'common.save': 'Salvar',
    'common.edit': 'Editar',
    'common.delete': 'Excluir',
    'common.view': 'Ver',
    'common.download': 'Baixar',
    'common.upload': 'Enviar',
    'common.search': 'Buscar',
    'common.filter': 'Filtrar',
    'common.sort': 'Ordenar',
    'common.refresh': 'Atualizar',
    'common.close': 'Fechar',
    'common.next': 'Próximo',
    'common.previous': 'Anterior',
    'common.yes': 'Sim',
    'common.no': 'Não'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.dashboard': 'Tableau de bord',
    'nav.documents': 'Documents',
    'nav.calendar': 'Calendrier',
    'nav.settings': 'Paramètres',
    'nav.help': 'Aide',
    'nav.logout': 'Déconnexion',
    'nav.login': 'Connexion',
    'nav.register': 'S\'inscrire',
    
    'hero.title': 'Plateforme Intégrée de Services Juridiques Numériques',
    'hero.subtitle': 'Optimisez votre gestion juridique avec une technologie avancée. Accédez aux outils numériques, aux conseils spécialisés et aux solutions personnalisées pour chaque besoin juridique.',
    'hero.cta.primary': 'Explorer les Services',
    'hero.cta.secondary': 'En savoir plus',
    
    'contact.form.title': 'Envoyez-nous un message',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'Adresse email',
    'contact.form.phone': 'Téléphone',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Envoyer le message',
    'contact.form.sending': 'Envoi en cours...',
    'contact.form.success': 'Message envoyé avec succès',
    'contact.form.error': 'Erreur lors de l\'envoi du message',
    
    'features.documents.title': 'Gestion de Documents',
    'features.documents.description': 'Automatisation intelligente avec technologie d\'analyse avancée pour la création, révision et validation de documents juridiques avec assistance IA.',
    'features.express.title': 'Procédures Express',
    'features.express.description': 'Accélérez vos processus administratifs et juridiques avec assistance en temps réel, suivi numérique et notifications automatisées à chaque étape.',
    'features.security.title': 'Sécurité Garantie',
    'features.security.description': 'Protection intégrale des données et documents grâce au chiffrement de niveau bancaire, validation biométrique et conformité aux réglementations internationales.',
    
    'theme.light': 'Mode clair',
    'theme.dark': 'Mode sombre',
    'theme.system': 'Système',
    
    'common.loading': 'Chargement...',
    'common.error': 'Erreur',
    'common.success': 'Succès',
    'common.cancel': 'Annuler',
    'common.confirm': 'Confirmer',
    'common.save': 'Sauvegarder',
    'common.edit': 'Modifier',
    'common.delete': 'Supprimer',
    'common.view': 'Voir',
    'common.download': 'Télécharger',
    'common.upload': 'Envoyer',
    'common.search': 'Rechercher',
    'common.filter': 'Filtrer',
    'common.sort': 'Trier',
    'common.refresh': 'Actualiser',
    'common.close': 'Fermer',
    'common.next': 'Suivant',
    'common.previous': 'Précédent',
    'common.yes': 'Oui',
    'common.no': 'Non'
  }
};

interface I18nProviderProps {
  children: React.ReactNode;
}

export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(() => {
    const savedLocale = localStorage.getItem('legalflow-locale') as Locale;
    if (savedLocale && translations[savedLocale]) {
      return savedLocale;
    }
    
    // Detect browser language
    const browserLang = navigator.language.split('-')[0] as Locale;
    return translations[browserLang] ? browserLang : 'es';
  });

  const availableLocales: Locale[] = ['es', 'en', 'pt', 'fr'];

  useEffect(() => {
    localStorage.setItem('legalflow-locale', locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRTL(locale) ? 'rtl' : 'ltr';
    
    // Log locale change
    auditLogService.logUserAction('locale_change', 'i18n', locale, {
      previous_locale: localStorage.getItem('legalflow-locale'),
      new_locale: locale
    });
  }, [locale]);

  const t = (key: string, params?: Record<string, string>): string => {
    let translation = translations[locale][key] || translations['es'][key] || key;
    
    if (params) {
      Object.entries(params).forEach(([param, value]) => {
        translation = translation.replace(`{{${param}}}`, value);
      });
    }
    
    return translation;
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat(getLocaleCode(locale), {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const formatCurrency = (amount: number, currency = 'EUR'): string => {
    return new Intl.NumberFormat(getLocaleCode(locale), {
      style: 'currency',
      currency
    }).format(amount);
  };

  const formatNumber = (number: number): string => {
    return new Intl.NumberFormat(getLocaleCode(locale)).format(number);
  };

  const formatTime = (date: Date): string => {
    return new Intl.DateTimeFormat(getLocaleCode(locale), {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  const formatRelativeTime = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return t('time.now');
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return t('time.minutes_ago', { minutes: minutes.toString() });
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return t('time.hours_ago', { hours: hours.toString() });
    } else {
      const days = Math.floor(diffInSeconds / 86400);
      return t('time.days_ago', { days: days.toString() });
    }
  };

  const getLocalizedPath = (path: string): string => {
    // For future use with localized routing
    return `/${locale}${path}`;
  };

  const isRTL = (locale: Locale): boolean => {
    // Add RTL languages as needed
    return false;
  };

  const getLocaleCode = (locale: Locale): string => {
    const localeMap = {
      es: 'es-ES',
      en: 'en-US',
      pt: 'pt-BR',
      fr: 'fr-FR'
    };
    return localeMap[locale];
  };

  return (
    <I18nContext.Provider value={{
      locale,
      setLocale,
      t,
      formatDate,
      formatCurrency,
      formatNumber,
      formatTime,
      formatRelativeTime,
      isRTL: isRTL(locale),
      availableLocales,
      getLocalizedPath
    }}>
      {children}
    </I18nContext.Provider>
  );
};
