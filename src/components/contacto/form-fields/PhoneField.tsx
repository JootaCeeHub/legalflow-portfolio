
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PhoneFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
}

const PhoneField = ({ value, onChange, onBlur, error, touched }: PhoneFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="telefono">Teléfono (opcional)</Label>
      <Input
        id="telefono"
        placeholder="+34 XXX XXX XXX"
        className={`border-gray-200 focus:border-primary focus-visible:ring-primary/30 ${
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

export default PhoneField;
