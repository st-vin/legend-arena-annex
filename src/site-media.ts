const image = (fileName: string) => `${import.meta.env.BASE_URL}images/${fileName}`;
const imageSet = (baseName: string, widths: number[]) =>
  widths.map((width) => `${image(`${baseName}-${width}.webp`)} ${width}w`).join(', ');

export const galleryPhotos = [
  {
    src: image('compound-exterior-1145.webp'),
    srcSet: imageSet('compound-exterior', [480, 800, 1145]),
    width: 1145,
    height: 542,
    title: 'The compound',
    caption: 'A sunny front view with greenery and outdoor seating.',
    alt: 'The Legends Arena compound beneath a blue sky, with greenery and shaded outdoor tables.',
  },
  {
    src: image('guest-room-946.webp'),
    srcSet: imageSet('guest-room', [400, 800, 946]),
    width: 946,
    height: 658,
    title: 'Room details',
    caption: 'Blue upholstery, crisp linens, and patterned curtains.',
    alt: 'A guest room with white bedding, a blue upholstered headboard, and geometric curtains.',
  },
  {
    src: image('courtyard-1200.webp'),
    srcSet: imageSet('courtyard', [480, 800, 1200]),
    width: 1262,
    height: 561,
    title: 'Outdoor seating',
    caption: 'Tables and shade umbrellas across the courtyard.',
    alt: 'Outdoor tables and shade umbrellas in the venue courtyard.',
  },
  {
    src: image('dining-room-1000.webp'),
    srcSet: imageSet('dining-room', [480, 800, 1000]),
    width: 1000,
    height: 744,
    title: 'Dining room',
    caption: 'Indoor seating with a view toward the courtyard.',
    alt: 'Dining tables and wicker chairs inside a covered venue overlooking the courtyard.',
  },
  {
    src: image('restaurant-1200.webp'),
    srcSet: imageSet('restaurant', [480, 800, 1200]),
    width: 1334,
    height: 509,
    title: 'Restaurant seating',
    caption: 'A second view across the dining area.',
    alt: 'An indoor dining area with tables, chairs, and dark structural columns.',
  },
];
