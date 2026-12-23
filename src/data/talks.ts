import type { Entry } from './journal';

export const GOTO = {
  date: '2024-06',
  category: 'Talks',
  title: 'Inside Eneco’s Virtual Power Plant',
  paragraphs: [
    'Sebastian Du Rand and I spoke at GOTO Amsterdam about the two and a half years we spent building Eneco’s Virtual Power Plant. We covered how to handle high volumes of data and keep the system running when parts fail.',
  ],
  links: [
    {
      label: 'Watch the talk',
      url: 'https://www.youtube.com/watch?v=_8VDvfFzHAk',
    },
    {
      label: '09:33 High volumes of data',
      url: 'https://www.youtube.com/watch?v=_8VDvfFzHAk&t=573s',
    },
    {
      label: '14:30 Resiliency',
      url: 'https://www.youtube.com/watch?v=_8VDvfFzHAk&t=870s',
    },
    {
      label: '21:05 Aggregation layer',
      url: 'https://www.youtube.com/watch?v=_8VDvfFzHAk&t=1265s',
    },
  ],
  image: {
    src: '/journal/goto.jpg',
    alt: 'Sebastian Du Rand and Wesley Coetzee at GOTO Amsterdam 2024',
    width: 1280,
    height: 720,
  },
} satisfies Entry;
export const TALKS: Entry[] = [
  GOTO,
  {
    date: '2018-09',
    category: 'Talks',
    title: 'Building a mobile app with Ionic',
    paragraphs: [
      'I spoke at the Derivco Hackathon about developing a mobile application with the Ionic Framework.',
    ],
    links: [
      {
        label: 'Talk listed on my CV',
        url: 'https://cv.wezzcoetzee.com',
      },
    ],
  },
];
