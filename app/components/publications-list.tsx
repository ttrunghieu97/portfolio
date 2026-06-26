import { PublicationsCard } from './publication-card';
import { publications } from '@utils/data/publications';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from './helper/section-header';

export default function PublicationsList({ limit }: { limit?: number }) {
  const sorted = [...publications].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );
  const displayed = limit ? sorted.slice(0, limit) : sorted;

  return (
    <div id="publications" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20" />
      <SectionHeader title="Publications" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        {displayed.map((pub) =>
          pub.cover_image && <PublicationsCard publication={pub} key={pub.url || pub.title} />
        )}
      </div>
      <div className="flex justify-center mt-5 lg:mt-12">
        <Link
          className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
          href="/publications"
        >
          <span>View More</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
