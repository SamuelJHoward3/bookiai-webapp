export const getMockResponse = (input) => {
  const lower = input.toLowerCase();
  if (lower.includes('plumber')) {
    return (
      'We found a plumber in your area: Joe’s Plumbing.\n' +
      'Check their calendar here: https://calendly.com/joesplumbing'
    );
  }
  if (lower.includes('electrician')) {
    return (
      'Available electrician: Bright Sparks.\n' +
      'Book here: https://calendly.com/brightsparks'
    );
  }
  return 'Please provide more details like the service needed and your location (ZIP code).';
};
