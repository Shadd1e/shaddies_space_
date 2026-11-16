import { Eyebrow, Section, TextLink } from "@/components/ui";
import { site } from "@/content/site";
import PhotoPlaceholder from "../PhotoPlaceholder";

export const pianoParagraph =
  "When I’m not building, I’m at the piano. I have a genuine addiction to the grand piano, and when I’m not playing, there’s usually some classical music on.";

export default function AboutTeaser() {
  return (
    <Section id="about" tone="alt" bordered labelledBy="about-h" containerClassName="flex flex-wrap items-center gap-14">
      <PhotoPlaceholder className="min-w-[260px] flex-[0_1_360px]" />
      <div className="flex flex-[1_1_440px] flex-col gap-5">
        <Eyebrow className="mb-0">About</Eyebrow>
        <h2 id="about-h" className="text-h2 font-bold leading-[1.12]">
          I&rsquo;m Shaddie. I build systems, run companies, and teach what I use.
        </h2>
        <p className="text-[17px] leading-[1.7] text-body">
          I co-founded Rachwin Technologies, where I&rsquo;m CTO behind ShopprHQ and KippBooking. I&rsquo;m also lead
          engineer at Aether Jade Innovations, the team behind SunPay. Based in {site.city}, I&rsquo;ve built systems for
          teams across fashion, logistics, hospitality and fintech.
        </p>
        <p className="text-[17px] leading-[1.7] text-body">{pianoParagraph}</p>
        <TextLink href="/about">
          More about me <span aria-hidden="true">&nbsp;→</span>
        </TextLink>
      </div>
    </Section>
  );
}
