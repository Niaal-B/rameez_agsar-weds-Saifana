export const invitation = {
  bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Beneficent, the Most Merciful',
  tagline: ['Together', 'in faith'],
  bride: 'Saifana',
  groom: 'Rameez Agsar',
  ceremony: 'Nikah',
  dateShort: '09 · 01 · 2027',
  dateLong: '9 & 10 January 2027',
  dateIso: '2027-01-09',
  time: 'Sat & Sun · After Maghrib',
  venueLabel: 'Venue:',
  venue: 'Jasmin Mazil',
  ctaLabel: 'Open Invitation',
  ctaSub: 'Insha Allah',
  ctaHint: 'Tap to begin',
  countdownTarget: '2027-01-09T18:30:00+05:30'
};

// Background song (YouTube), starts when the invitation is opened
export const music = {
  youtubeId: 'r1L3H6peu8U',
  startSeconds: 0
};

// Creator credit shown on the intro screen and footer
export const creator = {
  label: 'Crafted by',
  handle: '@niaal._',
  url: 'https://www.instagram.com/niaal._/'
};

export const images = {
  doors: '/doors.jpg',
  card: '/card.jpg',
  backdrop: '/backdrop.jpg',
  // Couple photo shown after the opening card; set to '' to hide the section
  couple: '/couple.jpg'
};

export const invitationMessage = [
{ text: 'In the name of Allah, the Most Beneficent, the Most Merciful. Mr. Muhammed Saleem & Mrs. Rabiya K cordially invite you to the Nikah of their son ' },
{ text: 'Rameez Agsar', emphasis: true },
{ text: ' with ' },
{ text: 'Saifana', emphasis: true },
{ text: ' (D/O Mr. Muhammed K & Mrs. Thahira M). Your gracious presence and prayers will make our celebration truly blessed.' }];


export const keyDetails: ReadonlyArray<{icon: 'calendar' | 'clock' | 'pin' | 'moon'; label: string; value: string; note: string;}> = [];

export const timeline = [
{
  date: 'Saturday, 9 January 2027 · Insha Allah',
  title: 'Nikah — Day 1',
  time: 'After Maghrib',
  place: 'Jasmin Mazil, Bekal, Haddad Nagar',
  description: 'Solemnised according to Islamic traditions and sacred wedding rituals.'
},
{
  date: 'Sunday, 10 January 2027 · Insha Allah',
  title: 'Nikah — Day 2',
  time: 'After Maghrib',
  place: 'Jasmin Mazil, Bekal, Haddad Nagar',
  description: 'Celebrate with us as we begin our new journey together with family and well-wishers.'
}];


export const couple = {
  groom: {
    role: 'The Groom',
    name: 'Rameez Agsar',
    lines: ['Son of Mr. Muhammed Saleem & Mrs. Rabiya K']
  },
  bride: {
    role: 'The Bride',
    name: 'Saifana',
    lines: ['Daughter of Mr. Muhammed K & Mrs. Thahira M']
  }
};

export const hosts: {first: string;second: string;address: string;phone?: string;note: string;} = {
  first: 'Mr. Muhammed Saleem',
  second: 'Mrs. Rabiya K',
  address: 'Jasmin Mazil, Bekal, Haddad Nagar',
  note: 'together with their families, relatives and well-wishers.'
};

export const events = [
{
  label: 'Nikah',
  day: 'Saturday & Sunday',
  date: '9 & 10 January 2027',
  time: 'After Maghrib',
  venue: 'Jasmin Mazil',
  place: 'Bekal, Haddad Nagar',
  description: "Join us for the sacred Nikah ceremony as we begin our journey together with Allah's blessings.",
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jasmin+Mazil+Bekal+Haddad+Nagar'
}];


export const closing = {
  blessing: 'May Almighty Allah bless this union with health, harmony, peace and happiness for a lifetime.',
  dates: 'Nikah · 9 & 10 January 2027 · After Maghrib'
};
