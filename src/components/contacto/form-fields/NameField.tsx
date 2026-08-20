
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NameFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
}

const NameField = ({ value, onChange, onBlur, error, touched }: NameFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="nombre">Nombre completo</Label>
      <Input
        id="nombre"
        placeholder="Ingrese su nombre"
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

export default NameField;
