
import { errorHandler } from '@/utils/errorHandler';

export interface AuditLogEntry {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'auth' | 'data' | 'system' | 'user' | 'security';
  success: boolean;
  metadata?: Record<string, any>;
}

export interface AuditLogQuery {
  userId?: string;
  action?: string;
  resource?: string;
  severity?: string;
  category?: string;
  startDate?: Date;
  endDate?: Date;
  limit?: number;
  offset?: number;
}

export class AuditLogService {
  private logs: AuditLogEntry[] = [];
  private maxLogs = 5000;
  private storageKey = 'legalflow_audit_logs';

  constructor() {
    this.loadLogsFromStorage();
  }

  private generateId(): string {
    return `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private getCurrentUserId(): string {
    // Implementar lógica para obtener el usuario actual
    return localStorage.getItem('legalflow_user_id') || 'anonymous';
  }

  private getClientInfo() {
    return {
      ipAddress: 'client_ip', // En producción, obtener del servidor
      userAgent: navigator.userAgent
    };
  }

  log(
    action: string,
    resource: string,
    resourceId?: string,
    details?: Record<string, any>,
    severity: 'low' | 'medium' | 'high' | 'critical' = 'medium',
    category: 'auth' | 'data' | 'system' | 'user' | 'security' = 'user',
    success: boolean = true,
    metadata?: Record<string, any>
  ): void {
    try {
      const clientInfo = this.getClientInfo();
      
      const entry: AuditLogEntry = {
        id: this.generateId(),
        userId: this.getCurrentUserId(),
        action,
        resource,
        resourceId,
        details,
        timestamp: new Date(),
        ipAddress: clientInfo.ipAddress,
        userAgent: clientInfo.userAgent,
        severity,
        category,
        success,
        metadata
      };

      this.logs.unshift(entry);
      
      // Mantener solo los últimos registros
      if (this.logs.length > this.maxLogs) {
        this.logs = this.logs.slice(0, this.maxLogs);
      }

      this.saveLogsToStorage();
      
      // Log crítico también va a consola
      if (severity === 'critical') {
        console.error('Critical audit log:', entry);
      }

      // Notificar eventos de seguridad
      if (category === 'security') {
        this.notifySecurityEvent(entry);
      }

    } catch (error) {
      errorHandler.handleError(error as Error, 'high', {
        context: 'AuditLogService.log',
        action,
        resource
      });
    }
  }

  // Métodos específicos para diferentes tipos de eventos
  logAuthentication(action: string, success: boolean, details?: Record<string, any>): void {
    this.log(
      action,
      'authentication',
      undefined,
      details,
      success ? 'medium' : 'high',
      'auth',
      success
    );
  }

  logDataAccess(resource: string, resourceId: string, action: string, success: boolean = true): void {
    this.log(
      action,
      resource,
      resourceId,
      undefined,
      'low',
      'data',
      success
    );
  }

  logDataModification(resource: string, resourceId: string, action: string, changes?: Record<string, any>): void {
    this.log(
      action,
      resource,
      resourceId,
      { changes },
      'medium',
      'data',
      true
    );
  }

  logSystemEvent(action: string, details?: Record<string, any>, severity: 'low' | 'medium' | 'high' | 'critical' = 'medium'): void {
    this.log(
      action,
      'system',
      undefined,
      details,
      severity,
      'system',
      true
    );
  }

  logSecurityEvent(action: string, details?: Record<string, any>, severity: 'high' | 'critical' = 'high'): void {
    this.log(
      action,
      'security',
      undefined,
      details,
      severity,
      'security',
      false
    );
  }

  logUserAction(action: string, resource: string, resourceId?: string, details?: Record<string, any>): void {
    this.log(
      action,
      resource,
      resourceId,
      details,
      'low',
      'user',
      true
    );
  }

  // Consultas y filtros
  query(query: AuditLogQuery): AuditLogEntry[] {
    let filteredLogs = [...this.logs];

    if (query.userId) {
      filteredLogs = filteredLogs.filter(log => log.userId === query.userId);
    }

    if (query.action) {
      filteredLogs = filteredLogs.filter(log => log.action.includes(query.action!));
    }

    if (query.resource) {
      filteredLogs = filteredLogs.filter(log => log.resource === query.resource);
    }

    if (query.severity) {
      filteredLogs = filteredLogs.filter(log => log.severity === query.severity);
    }

    if (query.category) {
      filteredLogs = filteredLogs.filter(log => log.category === query.category);
    }

    if (query.startDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp >= query.startDate!);
    }

    if (query.endDate) {
      filteredLogs = filteredLogs.filter(log => log.timestamp <= query.endDate!);
    }

    // Aplicar paginación
    const offset = query.offset || 0;
    const limit = query.limit || 100;
    
    return filteredLogs.slice(offset, offset + limit);
  }

  getUserActivity(userId: string, limit: number = 50): AuditLogEntry[] {
    return this.query({ userId, limit });
  }

  getSecurityEvents(limit: number = 100): AuditLogEntry[] {
    return this.query({ category: 'security', limit });
  }

  getCriticalEvents(limit: number = 100): AuditLogEntry[] {
    return this.query({ severity: 'critical', limit });
  }

  getResourceActivity(resource: string, resourceId?: string, limit: number = 50): AuditLogEntry[] {
    return this.query({ resource, limit }).filter(log => 
      !resourceId || log.resourceId === resourceId
    );
  }

  // Análisis y reportes
  generateActivityReport(startDate: Date, endDate: Date): any {
    const logs = this.query({ startDate, endDate });
    
    const report = {
      totalEvents: logs.length,
      period: { startDate, endDate },
      categorySummary: this.summarizeByCategory(logs),
      severitySummary: this.summarizeBySeverity(logs),
      userActivity: this.summarizeByUser(logs),
      topActions: this.getTopActions(logs),
      securityEvents: logs.filter(log => log.category === 'security').length,
      failedEvents: logs.filter(log => !log.success).length,
      generatedAt: new Date().toISOString()
    };

    return report;
  }

  private summarizeByCategory(logs: AuditLogEntry[]): Record<string, number> {
    const summary: Record<string, number> = {};
    logs.forEach(log => {
      summary[log.category] = (summary[log.category] || 0) + 1;
    });
    return summary;
  }

  private summarizeBySeverity(logs: AuditLogEntry[]): Record<string, number> {
    const summary: Record<string, number> = {};
    logs.forEach(log => {
      summary[log.severity] = (summary[log.severity] || 0) + 1;
    });
    return summary;
  }

  private summarizeByUser(logs: AuditLogEntry[]): Record<string, number> {
    const summary: Record<string, number> = {};
    logs.forEach(log => {
      summary[log.userId] = (summary[log.userId] || 0) + 1;
    });
    return summary;
  }

  private getTopActions(logs: AuditLogEntry[], limit: number = 10): Array<{action: string, count: number}> {
    const actionCounts: Record<string, number> = {};
    logs.forEach(log => {
      actionCounts[log.action] = (actionCounts[log.action] || 0) + 1;
    });

    return Object.entries(actionCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, limit)
      .map(([action, count]) => ({ action, count }));
  }

  // Alertas de seguridad
  private notifySecurityEvent(entry: AuditLogEntry): void {
    // Implementar notificaciones de seguridad
    console.warn('Security event detected:', entry);
    
    // En producción, enviar notificación al equipo de seguridad
    if (entry.severity === 'critical') {
      this.sendSecurityAlert(entry);
    }
  }

  private sendSecurityAlert(entry: AuditLogEntry): void {
    // Implementar envío de alertas (email, Slack, etc.)
    console.error('CRITICAL SECURITY EVENT:', entry);
  }

  // Detección de patrones sospechosos
  detectSuspiciousActivity(userId: string, timeWindow: number = 3600000): boolean {
    const now = new Date();
    const windowStart = new Date(now.getTime() - timeWindow);
    
    const recentLogs = this.query({
      userId,
      startDate: windowStart,
      endDate: now
    });

    // Detectar múltiples intentos fallidos
    const failedAttempts = recentLogs.filter(log => !log.success && log.category === 'auth').length;
    if (failedAttempts > 5) {
      this.logSecurityEvent('suspicious_failed_attempts', {
        userId,
        failedAttempts,
        timeWindow
      });
      return true;
    }

    // Detectar actividad excesiva
    if (recentLogs.length > 100) {
      this.logSecurityEvent('excessive_activity', {
        userId,
        eventCount: recentLogs.length,
        timeWindow
      });
      return true;
    }

    return false;
  }

  // Gestión de almacenamiento
  private saveLogsToStorage(): void {
    try {
      const logsToStore = this.logs.slice(0, 1000); // Almacenar solo los últimos 1000
      localStorage.setItem(this.storageKey, JSON.stringify(logsToStore));
    } catch (error) {
      console.warn('Failed to save audit logs to storage:', error);
    }
  }

  private loadLogsFromStorage(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsedLogs = JSON.parse(stored);
        this.logs = parsedLogs.map((log: any) => ({
          ...log,
          timestamp: new Date(log.timestamp)
        }));
      }
    } catch (error) {
      console.warn('Failed to load audit logs from storage:', error);
      this.logs = [];
    }
  }

  // Exportar logs
  exportLogs(format: 'json' | 'csv' = 'json'): string {
    const logs = this.logs.slice(0, 1000); // Exportar últimos 1000 logs
    
    if (format === 'json') {
      return JSON.stringify(logs, null, 2);
    } else {
      return this.convertToCSV(logs);
    }
  }

  private convertToCSV(logs: AuditLogEntry[]): string {
    const headers = ['ID', 'User ID', 'Action', 'Resource', 'Resource ID', 'Timestamp', 'Severity', 'Category', 'Success'];
    const rows = logs.map(log => [
      log.id,
      log.userId,
      log.action,
      log.resource,
      log.resourceId || '',
      log.timestamp.toISOString(),
      log.severity,
      log.category,
      log.success ? 'true' : 'false'
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }

  // Limpiar logs antiguos
  cleanupOldLogs(daysToKeep: number = 30): void {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
    
    const initialCount = this.logs.length;
    this.logs = this.logs.filter(log => log.timestamp >= cutoffDate);
    
    const removedCount = initialCount - this.logs.length;
    
    if (removedCount > 0) {
      this.logSystemEvent('audit_logs_cleanup', {
        removedCount,
        remainingCount: this.logs.length,
        cutoffDate: cutoffDate.toISOString()
      });
      
      this.saveLogsToStorage();
    }
  }

  // Obtener estadísticas
  getStatistics(): any {
    const now = new Date();
    const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const last7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    return {
      totalLogs: this.logs.length,
      last24h: this.logs.filter(log => log.timestamp >= last24h).length,
      last7d: this.logs.filter(log => log.timestamp >= last7d).length,
      criticalEvents: this.logs.filter(log => log.severity === 'critical').length,
      securityEvents: this.logs.filter(log => log.category === 'security').length,
      failedEvents: this.logs.filter(log => !log.success).length,
      categories: this.summarizeByCategory(this.logs),
      severities: this.summarizeBySeverity(this.logs)
    };
  }
}

export const auditLogService = new AuditLogService();
