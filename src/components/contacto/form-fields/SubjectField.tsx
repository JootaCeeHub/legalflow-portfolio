
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SubjectFieldProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
}

const SubjectField = ({ value, onChange, onBlur, error, touched }: SubjectFieldProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="asunto">Asunto</Label>
      <Input
        id="asunto"
        placeholder="¿En qué podemos ayudarle?"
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

export default SubjectField;
