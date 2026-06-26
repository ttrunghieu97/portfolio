import Image from "next/image";
import { Briefcase } from "lucide-react";
import GlowCard from "./helper/glow-card";
import SectionHeader from "./helper/section-header";
import StudyAnimation from "./helper/study-animation";
import { timeline } from "@utils/data/timeline";

export default function Timeline() {
  return (
    <div id="education" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image src="/section.svg" alt="" width={1572} height={795} className="absolute top-0 -z-10" />
      <SectionHeader title="Timeline" />
      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-3/4 h-3/4">
              <StudyAnimation />
            </div>
          </div>
          <div>
            <div className="flex flex-col gap-6">
              {timeline.map((t) => (
                <GlowCard key={t.id} identifier={`timeline-${t.id}`}>
                  <div className="p-3 relative text-white">
                    <Image src="/blur-23.svg" alt="" width={1080} height={200} className="absolute bottom-0 opacity-80" />
                    <div className="flex justify-center">
                      <p className="text-xs sm:text-sm text-[#16f2b3]">{t.duration}</p>
                    </div>
                    <div className="flex items-center gap-x-8 px-3 py-5">
                      <div className="text-violet-500 transition-all duration-300 hover:scale-125">
                        <Briefcase size={36} />
                      </div>
                      <div>
                        <p className="text-base sm:text-xl mb-2 font-medium uppercase">{t.title}</p>
                        <p className="text-sm sm:text-base">{t.company}</p>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
