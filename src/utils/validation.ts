// utils/validation.ts
export const validatePhoneNumber = (phone: string): boolean => {
  if (!phone) return false;
  
  // Ethiopian phone format validation
  const cleaned = phone.replace(/\D/g, '');
  
  // Valid if:
  // - 9 digits (e.g., 911223344)
  // - 10 digits starting with 0 (e.g., 0911223344)
  // - 12 digits starting with 251 (e.g., 251911223344)
  return /^(\d{9}|0\d{9}|251\d{9})$/.test(cleaned);
};
// utils/validation.ts
export const formatPhoneNumber = (phone: string): string => {
  // Remove any non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format Ethiopian phone numbers
  if (cleaned.length === 10 && cleaned.startsWith('0')) {
    return `+251 ${cleaned.substring(1, 4)} ${cleaned.substring(4, 7)} ${cleaned.substring(7)}`;
  }
  
  // Format international numbers
  if (cleaned.length > 6) {
    return `+${cleaned}`;
  }
  
  return phone; // Return original if we don't know how to format
};