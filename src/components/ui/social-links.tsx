import { Mail } from "lucide-react";
import { BrandIcon } from "@/components/icons/brand-icon";
import { site } from "@/data/site";
import { SmartLink } from "./smart-link";

export function SocialLinks() {
  const { github, linkedin, email } = site.links;
  return (
    <div className="flex gap-3">
      <SmartLink href={github} label="GitHub" placeholder="GitHub link not added yet" className="key key-icon">
        <BrandIcon name="github" />
      </SmartLink>
      <SmartLink href={linkedin} label="LinkedIn" placeholder="LinkedIn link not added yet" className="key key-icon">
        <BrandIcon name="linkedin" />
      </SmartLink>
      <SmartLink href={email && `mailto:${email}`} label="Email" placeholder="Email address not added yet" className="key key-icon">
        <Mail size={22} aria-hidden="true" />
      </SmartLink>
    </div>
  );
}
