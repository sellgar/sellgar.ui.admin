export const variantStatusFormat = (status: string): string => {
  switch (status) {
    case 'active':
      return 'Активен';

    case 'disabled':
      return 'Отключён';

    case 'archived':
      return 'В архиве';

    default:
      return status;
  }
};
