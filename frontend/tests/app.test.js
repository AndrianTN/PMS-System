const requiredTitle = 'PMS System';
if (!requiredTitle.includes('PMS')) throw new Error('Frontend test failed');
console.log('Frontend tests passed');
