
import { useContactForm } from "@/hooks/useContactForm";
import NameField from "./form-fields/NameField";
import EmailField from "./form-fields/EmailField";
import PhoneField from "./form-fields/PhoneField";
import SubjectField from "./form-fields/SubjectField";
import MessageField from "./form-fields/MessageField";
import ContactFormSubmitButton from "./ContactFormSubmitButton";

const ContactForm = () => {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setTouchedField,
    handleSubmit,
    onSubmit
  } = useContactForm();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
        Envíenos un mensaje
      </h2>
      
      <form onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(onSubmit);
      }} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NameField
            value={values.nombre}
            onChange={(value) => setValue('nombre', value)}
            onBlur={() => setTouchedField('nombre')}
            error={errors.nombre}
            touched={touched.nombre}
          />
          
          <EmailField
            value={values.email}
            onChange={(value) => setValue('email', value)}
            onBlur={() => setTouchedField('email')}
            error={errors.email}
            touched={touched.email}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PhoneField
            value={values.telefono}
            onChange={(value) => setValue('telefono', value)}
            onBlur={() => setTouchedField('telefono')}
            error={errors.telefono}
            touched={touched.telefono}
          />
          
          <SubjectField
            value={values.asunto}
            onChange={(value) => setValue('asunto', value)}
            onBlur={() => setTouchedField('asunto')}
            error={errors.asunto}
            touched={touched.asunto}
          />
        </div>
        
        <MessageField
          value={values.mensaje}
          onChange={(value) => setValue('mensaje', value)}
          onBlur={() => setTouchedField('mensaje')}
          error={errors.mensaje}
          touched={touched.mensaje}
        />
        
        <ContactFormSubmitButton isSubmitting={isSubmitting} />
      </form>
    </div>
  );
};

export default ContactForm;
