// One picture per research topic, cropped from the figures in each paper.
const dir = '/assets/images/publication';
export interface Figure { src: string; alt: string; diagram?: boolean }

export const figures: Record<string, Figure> = {
  '/publications/hyperspectral-enhancement/': {
    src: `${dir}/S3RNet/S3RNet.png`, alt: 'S3RNet network architecture', diagram: true,
  },
  '/publications/image-deraining/': {
    src: `${dir}/compare/deraining-ours.webp`, alt: 'Harbour photo after rain streak removal by the proposed method',
  },
  '/publications/image-dehazing/': {
    src: `${dir}/compare/dehazing-ours.webp`, alt: 'City street photo after haze removal by the proposed method',
  },
  '/publications/super-resolution/': {
    src: `${dir}/compare/super-resolution-ours.webp`, alt: 'Animation frame detail after super-resolution by the proposed method',
  },
};
