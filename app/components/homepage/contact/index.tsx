import { MapPin, Phone, Mail } from "lucide-react";
import { GithubIcon, LinkedInIcon, XIcon, StackOverflowIcon, FacebookIcon } from "../../social-icons";
import ContactForm from './contact-form';
import SocialIcon from '../../social-icon';

const SOCIAL_LINKS = [
  { href: "https://github.com/ttrunghieu97", icon: GithubIcon },
  { href: "https://www.linkedin.com/in/ttrunghieu97/", icon: LinkedInIcon },
  { href: "https://x.com/ttrunghieu97", icon: XIcon },
  { href: "https://stackoverflow.com/users/20655122/", icon: StackOverflowIcon },
  { href: "https://www.facebook.com/ttrunghieu97", icon: FacebookIcon },
];

function ContactInfo({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <p className="text-sm md:text-xl flex items-center gap-3">
      <span className="bg-[#8b98a5] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-800 cursor-pointer">
        <Icon size={36} />
      </span>
      <span>{text}</span>
    </p>
  );
}

function ContactSection() {
  return (
    <div id="contact" className="my-12 lg:my-16 relative mt-24 text-white">
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">CONTACT</span>
        <span className="h-36 w-[2px] bg-[#1a1443]" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <ContactForm />
        <div className="lg:w-3/4">
          <div className="flex flex-col gap-5 lg:gap-9">
            <ContactInfo icon={Mail} text="admin@hieutt.id.vn" />
            <ContactInfo icon={Phone} text="0982148837" />
            <ContactInfo icon={MapPin} text="Tan My - Chiem Hoa - Tuyen Quang" />
          </div>
          <div className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-10">
            {SOCIAL_LINKS.map(({ href, icon: Icon }) => (
              <SocialIcon key={href} href={href}>
                <Icon size={48} />
              </SocialIcon>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
