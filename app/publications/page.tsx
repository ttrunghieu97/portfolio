import { PublicationsCard } from '../components/publication-card';
import { publications } from '@utils/data/publications';
import SectionHeader from '../components/helper/section-header';

export default function Page() {
  const sorted = [...publications].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );

  return (
    <div id="publications" className="z-50 my-12 border-[#25213b]">
      <SectionHeader title="Publications" showGradientLine={false} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 lg:gap-8 xl:gap-10">
        {sorted.map((pub) =>
          pub.cover_image && <PublicationsCard publication={pub} key={pub.url || pub.title} />
        )}
      </div>
    </div>
  );
}
