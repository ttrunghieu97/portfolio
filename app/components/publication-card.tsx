"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { timeConverter } from '@utils/time-converter';

export interface Publication {
  cover_image: string;
  published_at: string;
  url: string;
  title: string;
}

export function PublicationsCard({ publication }: { publication: Publication }) {
  const [src, setSrc] = useState(publication.cover_image);
  const hasUrl = publication.url.length > 0;

  const card = (
    <div className="p-2 sm:p-3 flex flex-col">
      <div className="flex justify-between items-center text-[#16f2b3] text-sm">
        <p>{timeConverter(publication.published_at)}</p>
      </div>
      <p className="my-2 lg:my-3 text-lg text-white sm:text-xl font-medium line-clamp-3">
        {publication.title}
      </p>
    </div>
  );

  return (
    <div className="border border-[#1d293a] hover:border-[#464c6a] transition-all duration-500 bg-[#1b203e] rounded-lg relative group">
      <div className="relative h-44 lg:h-52 w-auto cursor-pointer overflow-hidden rounded-t-lg">
        <Image
          src={src}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
          alt={`Cover of ${publication.title}`}
          className="object-cover group-hover:scale-110 transition-all duration-300"
          onError={() => setSrc("https://placehold.co/600x400.png")}
        />
      </div>
      {hasUrl ? (
        <Link target="_blank" href={publication.url}>
          {card}
        </Link>
      ) : (
        card
      )}
    </div>
  );
}
