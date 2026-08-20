
export const validateDNI = (dni: string): boolean => {
  const dniRegex = /^\d{8}[A-Z]$/;
  if (!dniRegex.test(dni)) return false;

  const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const number = parseInt(dni.substring(0, 8), 10);
  const letter = dni.charAt(8);

  return letters.charAt(number % 23) === letter;
};

export const validateNIF = (nif: string): boolean => {
  const nifRegex = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/i;
  if (!nifRegex.test(nif)) return false;

  const letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const number = parseInt(nif.substring(0, 8), 10);
  const letter = nif.charAt(8).toUpperCase();

  return letters.charAt(number % 23) === letter;
};

export const validateCIF = (cif: string): boolean => {
  const cifRegex = /^[ABCDEFGHJNPQRSUVW]\d{7}[0-9A-J]$/;
  if (!cifRegex.test(cif)) return false;

  const letters = 'JABCDEFGHI';
  const number = cif.substring(1, 8);
  const control = cif.charAt(8);
  
  let sum = 0;
  for (let i = 0; i < number.length; i++) {
    const digit = parseInt(number[i], 10);
    if (i % 2 === 0) {
      const doubled = digit * 2;
      sum += doubled > 9 ? doubled - 9 : doubled;
    } else {
      sum += digit;
    }
  }
  
  const expectedControl = (10 - (sum % 10)) % 10;
  return control === expectedControl.toString() || control === letters[expectedControl];
};

export const validateIBAN = (iban: string): boolean => {
  const ibanRegex = /^ES\d{2}\s?\d{4}\s?\d{4}\s?\d{1}\s?\d{1}\s?\d{10}$/;
  const cleanIban = iban.replace(/\s/g, '');
  
  if (!ibanRegex.test(cleanIban)) return false;
  
  // Move first 4 characters to end
  const rearranged = cleanIban.substring(4) + cleanIban.substring(0, 4);
  
  // Replace letters with numbers
  const numeric = rearranged.replace(/[A-Z]/g, (char) => {
    return (char.charCodeAt(0) - 'A'.charCodeAt(0) + 10).toString();
  });
  
  // Check mod 97
  return BigInt(numeric) % 97n === 1n;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+34|0034|34)?[6-9]\d{8}$/;
  const cleanPhone = phone.replace(/[\s-]/g, '');
  return phoneRegex.test(cleanPhone);
};

export const validatePostalCode = (postalCode: string): boolean => {
  const postalRegex = /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/;
  return postalRegex.test(postalCode);
};
