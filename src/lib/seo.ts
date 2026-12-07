import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { siteUrl } from '@/lib/site';

export const homeTitle = 'Rahul Yadav | Full-Stack, Blockchain & AI Engineer';
export const homeDescription = 'Rahul Yadav is pursuing a master’s in computer science and engineering at IIT Roorkee. Explore his MERN, Solidity, and AI/ML projects.';
export const socialImage = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Rahul Yadav, full-stack, blockchain and AI engineer',
};

export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  const socialTitle = pathname === '/' ? title : `${title} | ${profile.name}`;
  const url = siteUrl(pathname);
  const image = { ...socialImage, url: siteUrl(socialImage.url) };
  return {
    title: pathname === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: profile.name,
      title: socialTitle,
      description,
      url,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image] },
  };
}
