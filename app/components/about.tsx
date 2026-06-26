import Image from "next/image";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon, FacebookIcon, XIcon } from "./social-icons";

export default function About() {
  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      <Image src="/hero.svg" alt="" width={1572} height={795} className="absolute -top-[98px] -z-10" priority={false} />
      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hello, <br />
            This is <span className="text-pink-500">Hieu - Te Trung</span>
            {`, I'm a `}
            <span className="text-[#16f2b3]">Bachelor of Information Technology</span>
          </h1>
          <h2 className="text-lg text-[#8b98a5] mt-4 lg:mt-6">
            I'm a recent graduate passionate about computer vision and have written several articles on the topic using Python. Besides, I enjoy developing web applications with Next.js and TypeScript, as well as exploring DevOps and managing servers.
          </h2>
          <div className="my-12 flex items-center gap-5">
            {[
              { href: "https://github.com/ttrunghieu97", label: "GitHub", icon: GithubIcon },
              { href: "https://www.linkedin.com/in/ttrunghieu97/", label: "LinkedIn", icon: LinkedInIcon },
              { href: "https://www.facebook.com/ttrunghieu97/", label: "Facebook", icon: FacebookIcon },
              { href: "https://x.com/ttrunghieu97", label: "Twitter", icon: XIcon },
            ].map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} target="_blank" aria-label={label} className="transition-all text-pink-500 hover:scale-125 duration-300">
                <Icon size={30} />
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="#contact" className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600">
              <span className="block px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] no-underline transition-all duration-200 ease-out md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <Mail size={16} />
              </span>
            </Link>
            <Link className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
              target="_blank" href="/resume/tetrunghieu_resume.pdf">
              <span>Get Resume</span>
              <Download size={16} />
            </Link>
          </div>
        </div>
        <div className="flex justify-center order-1 lg:order-2">
          <Image src="/profile.webp" width={450} height={450} alt="ttrunghieu97" priority />
        </div>
      </div>
    </section>
  );
}
