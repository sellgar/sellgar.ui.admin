export const statusColorFormat = (status: string): 'green' | 'blue' | 'orange' | 'red' | 'gray' => {
  switch (status) {
    case 'active':
    case 'paid':
    case 'completed':
      return 'green';

    case 'confirming':
    case 'rejecting':
    case 'processing':
      return 'blue';

    case 'partially_returned':
    case 'returned':
    case 'closed':
    case 'ready':
    case 'expiring':
      return 'orange';

    case 'rejected':
    case 'expired':
    case 'failed':
      return 'red';

    default:
      return 'gray';
  }
};
