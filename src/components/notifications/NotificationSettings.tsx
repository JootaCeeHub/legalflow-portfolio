
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

interface NotificationSettingsProps {
  settings: {
    soundEnabled: boolean;
    browserNotifications: boolean;
    emailNotifications: boolean;
    pushNotifications: boolean;
    autoMarkRead: boolean;
    groupSimilar: boolean;
  };
  onSettingsChange: (settings: any) => void;
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({
  settings,
  onSettingsChange
}) => {
  const updateSetting = (key: string, value: boolean) => {
    onSettingsChange(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración de Notificaciones</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sound-enabled">Sonido</Label>
              <p className="text-sm text-gray-600">Reproducir sonido para nuevas notificaciones</p>
            </div>
            <Switch
              id="sound-enabled"
              checked={settings.soundEnabled}
              onCheckedChange={(checked) => updateSetting('soundEnabled', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="browser-notifications">Notificaciones del navegador</Label>
              <p className="text-sm text-gray-600">Mostrar notificaciones en el navegador</p>
            </div>
            <Switch
              id="browser-notifications"
              checked={settings.browserNotifications}
              onCheckedChange={(checked) => updateSetting('browserNotifications', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="email-notifications">Notificaciones por email</Label>
              <p className="text-sm text-gray-600">Recibir notificaciones importantes por email</p>
            </div>
            <Switch
              id="email-notifications"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="auto-mark-read">Marcar como leída automáticamente</Label>
              <p className="text-sm text-gray-600">Marcar notificaciones como leídas al verlas</p>
            </div>
            <Switch
              id="auto-mark-read"
              checked={settings.autoMarkRead}
              onCheckedChange={(checked) => updateSetting('autoMarkRead', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="group-similar">Agrupar notificaciones similares</Label>
              <p className="text-sm text-gray-600">Agrupar notificaciones del mismo tipo</p>
            </div>
            <Switch
              id="group-similar"
              checked={settings.groupSimilar}
              onCheckedChange={(checked) => updateSetting('groupSimilar', checked)}
            />
          </div>
        </div>

        <div className="pt-4">
          <Button>
            Guardar configuración
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;
