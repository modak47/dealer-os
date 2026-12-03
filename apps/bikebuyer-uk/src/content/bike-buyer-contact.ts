/** Business facts confirmed by the owner on 30 October 2026. */
export const bikeBuyerContact = {
  phone: '07984 763470',
  telephone: '+447984763470',
  callUrl: 'tel:+447984763470',
  whatsappUrl: 'https://wa.me/447984763470',
  email: 'info@bikebuyeruk.co.uk',
  emailUrl: 'mailto:info@bikebuyeruk.co.uk',
  hours: 'Monday–Saturday 9am–5pm. Sunday closed.',
  hoursAvailable: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '17:00',
  },
} as const;
