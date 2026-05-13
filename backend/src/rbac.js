export function canEditTask(userRole) {
  return ['Admin', 'Manager', 'User'].includes(userRole);
}
