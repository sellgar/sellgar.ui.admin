export const phoneFormat = (phone: string) => {
  const cleaned = phone.toString().replace(/\D/g, '');

  if (cleaned.length === 11 && cleaned[0] === '8') {
    /** Российский номер формата 8XXXXXXXXXX -> +7 XXX XXX XX XX */
    return `+7 ${cleaned.substring(1, 4)} ${cleaned.substring(4, 7)} ${cleaned.substring(7, 9)} ${cleaned.substring(9, 11)}`;
  } else if (cleaned.length === 11 && cleaned[0] === '7') {
    /** Российский номер формата 7XXXXXXXXXX -> +7 XXX XXX XX XX */
    return `+7 ${cleaned.substring(1, 4)} ${cleaned.substring(4, 7)} ${cleaned.substring(7, 9)} ${cleaned.substring(9, 11)}`;
  } else if (cleaned.length === 10) {
    /** Российский номер без кода страны -> +7 XXX XXX XX XX */
    return `+7 ${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6, 8)} ${cleaned.substring(8, 10)}`;
  } else {
    /** Для других форматов возвращаем как есть или обрабатываем по-другому */
    return phone;
  }
};
