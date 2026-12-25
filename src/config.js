export const wedding = {
  weddingDate: '2027-03-20',
  timezoneOffset: '+01:00',
  unlockHoursBefore: 0,
  lockHoursAfter: 36,
  banner: '',
  programme: [
    { time: '10:30', title: 'Guests arrive', note: 'Find your seat and enjoy a little welcome.' },
    { time: '11:00', title: 'The ceremony', note: 'A promise, witnessed by our favourite people.' },
    { time: '12:30', title: 'A little pause', note: 'Take a breath, raise a glass, take a photo.' },
    { time: '14:00', title: 'Dinner & dancing', note: 'Meet us at Olive & Ember Hall to celebrate.' },
  ],
  dressCode: {
    note: 'A touch of these colours would make our celebration even more beautiful.',
    colours: [
      { name: 'Terracotta', value: '#b85f43' },
      { name: 'Olive', value: '#71805b' },
      { name: 'Champagne', value: '#d9b672' },
    ],
  },
  mc: 'MC: Dami Bello',
  photoSessionStart: '2027-03-20T12:30:00',
  currentPhotoGroup: '',
  photoOrder: [
    { order: 1, group: 'Couple and bridal party', note: 'Near the main entrance' },
    { order: 2, group: 'Couple with both families', note: 'By the garden arch' },
    { order: 3, group: 'Friends and guests', note: 'On the terrace' },
  ],
  showGifts: true,
  gifts: {
    message: 'Your presence is the greatest gift. If you would like to honour us with a gift, you can find the details below.',
    bankName: 'Sample Bank',
    accountName: 'Amara and Tobi',
    accountNumber: '0123456789',
    links: [
      { label: 'Gift registry', url: 'https://example.com/amara-and-tobi-registry' },
    ],
  },
  couple: {
    names: ['Amara', 'Tobi'],
    initials: 'A & T',
  },
  families: {
    first: 'The Okafor and Nwosu families',
    second: 'The Adebayo and Williams families',
    invitation:
      'Together with their families, Amara and Tobi joyfully invite you to celebrate the beginning of their forever.',
  },
  date: {
    iso: '2027-03-20T11:00:00+01:00',
    display: 'Saturday, 20 March 2027',
    city: 'Abuja, Nigeria',
  },
  rsvp: {
    deadline: '20 February 2027',
  },
  venues: [
    {
      type: 'The ceremony',
      name: 'The Ivory Courtyard',
      address: 'Plot 18, Aso Drive, Maitama, Abuja',
      time: '11:00 am',
      mapsQuery: 'The Ivory Courtyard, Aso Drive, Maitama, Abuja, Nigeria',
    },
    {
      type: 'The reception',
      name: 'Olive & Ember Hall',
      address: '12 Crescent Road, Wuse 2, Abuja',
      time: '2:00 pm',
      mapsQuery: 'Olive and Ember Hall, Wuse 2, Abuja, Nigeria',
    },
  ],
  images: {
    hero: [
      'https://picsum.photos/seed/amara-tobi-portrait-01/900/1300',
      'https://picsum.photos/seed/amara-tobi-portrait-02/900/1300',
      'https://picsum.photos/seed/amara-tobi-portrait-03/900/1300',
    ],
    gallery: [
      'https://picsum.photos/seed/amara-tobi-moment-01/720/960',
      'https://picsum.photos/seed/amara-tobi-moment-02/720/960',
      'https://picsum.photos/seed/amara-tobi-moment-03/720/960',
      'https://picsum.photos/seed/amara-tobi-moment-04/720/960',
      'https://picsum.photos/seed/amara-tobi-moment-05/720/960',
    ],
  },
  musicPath: '/song.mp3',
}
