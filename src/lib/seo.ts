import type { Metadata } from 'next';
import { profile } from '@/content/profile';

export const homeTitle = 'Rahul Yadav | Full-Stack, Blockchain & AI Engineer';
export const homeDescription = 'Rahul Yadav is an IIT Roorkee M.Tech student building MERN stack applications, Solidity smart contracts, and AI/ML systems. Explore his engineering projects and research.';
export const socialImage = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Rahul Yadav, full-stack, blockchain and AI engineer',
};

export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  const socialTitle = pathname === '/' ? title : `${title} | ${profile.name}`;
  return {
    title: pathname === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: profile.name,
      title: socialTitle,
      description,
      url: pathname,
      images: [socialImage],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [socialImage] },
  };
}
