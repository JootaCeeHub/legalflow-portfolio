
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface MessageFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
}

const MessageField = ({ value, onChange, onBlur, error, touched }: MessageFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="mensaje">Mensaje</Label>
      <Textarea
        id="mensaje"
        placeholder="Escriba su consulta detallada aquí..."
        rows={5}
        className={`resize-none border-gray-200 focus:border-primary focus-visible:ring-primary/30 ${
          touched && error ? 'border-red-500' : ''
        }`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
      />
      {touched && error && (
        <p className="text-xs text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
};

export default MessageField;
