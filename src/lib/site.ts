export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteUrl = "https://denyspiven.github.io/DenysPivenContacts";

export const name = "Denys Piven";

export type LinkIcon =
  | "instagram"
  | "linkedin"
  | "telegram"
  | "github"
  | "youtube"
  | "steam"
  | "cv";

export type ProfileLink = {
  href: string;
  label: string;
  icon: LinkIcon;
  download?: boolean;
};

export type ProfileSection = {
  title: string;
  links: readonly ProfileLink[];
};

export type Profile = {
  name: string;
  description: string;
  sections: readonly ProfileSection[];
  alternateName?: string;
  jobTitle?: string;
};
