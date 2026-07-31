import Image from "next/image";
import {
  FaFilePdf,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaSteam,
  FaTelegram,
  FaYoutube,
} from "react-icons/fa6";
import {
  basePath,
  siteUrl,
  type Profile,
  type ProfileLink,
} from "@/lib/site";

const iconMap = {
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  telegram: FaTelegram,
  github: FaGithub,
  youtube: FaYoutube,
  steam: FaSteam,
  cv: FaFilePdf,
} as const;

function LinkButton({ href, label, icon, download }: ProfileLink) {
  const Icon = iconMap[icon];
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : download
          ? { download: true }
          : {})}
      aria-label={label}
      className="group relative flex w-full items-center rounded-2xl border border-neutral-800 bg-neutral-900 px-3 py-3.5 text-neutral-50 shadow-sm transition-transform duration-150 hover:scale-[1.02] hover:border-neutral-700 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 sm:px-4 sm:py-4"
    >
      <Icon aria-hidden className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
      <span className="mx-auto px-2 text-center text-xs font-medium sm:px-4 sm:text-sm">
        {label}
      </span>
    </a>
  );
}

type ProfilePageProps = {
  profile: Profile;
};

export function ProfilePage({ profile }: ProfilePageProps) {
  const { name, description, sections, alternateName, jobTitle } = profile;

  const allLinks = sections.flatMap((section) => section.links);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    ...(alternateName && { alternateName }),
    description,
    url: siteUrl,
    image: `${siteUrl}/hero.webp`,
    ...(jobTitle && { jobTitle }),
    sameAs: allLinks
      .filter((link) => link.href.startsWith("http"))
      .map((link) => link.href),
  };

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[640px] flex-col items-center px-5 py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="flex flex-col items-center text-center">
        <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full shadow-lg shadow-black/40 ring-4 ring-neutral-800">
          <Image
            src={`${basePath}/hero.webp`}
            alt={`Portrait of ${name}`}
            width={112}
            height={112}
            priority
            unoptimized
            className="size-full scale-[1.6] object-cover object-[center_12%]"
          />
        </div>
        <h1 className="mt-4 text-xl font-bold tracking-tight text-neutral-50">
          {name}
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          {description}
        </p>
      </header>

      <div className="mt-8 grid w-full grid-cols-2 gap-4">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {section.title}
            </h2>
            <nav
              aria-label={`${section.title} links`}
              className="flex flex-col gap-3"
            >
              {section.links.map((link) => (
                <LinkButton key={`${section.title}-${link.label}`} {...link} />
              ))}
            </nav>
          </section>
        ))}
      </div>
    </main>
  );
}
