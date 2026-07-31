import { name, type Profile } from "./site";

export const jobTitle = "Senior Java Developer";

export const profile: Profile = {
  name,
  description: "Senior Java Developer",
  alternateName: "DenysPiven",
  jobTitle,
  sections: [
    {
      title: "Work",
      links: [
        {
          href: "https://t.me/DenysPiven",
          label: "@DenysPiven",
          icon: "telegram",
        },
        {
          href: "https://drive.google.com/file/d/151ZSMGpYCIL1wQIRFhptkMMQIHCcs0Wk/view?usp=sharing",
          label: "CV",
          icon: "cv",
        },
        {
          href: "https://www.linkedin.com/in/DenysPiven/",
          label: "LinkedIn",
          icon: "linkedin",
        },
        {
          href: "https://github.com/DenysPiven",
          label: "GitHub",
          icon: "github",
        },
      ],
    },
    {
      title: "Personal",
      links: [
        {
          href: "https://t.me/PivDen2000",
          label: "@PivDen2000",
          icon: "telegram",
        },
        {
          href: "https://www.instagram.com/PivDen2000/",
          label: "Instagram",
          icon: "instagram",
        },
        {
          href: "https://www.youtube.com/@PivDen-jv3th",
          label: "YouTube",
          icon: "youtube",
        },
        {
          href: "https://steamcommunity.com/id/PivDen2000",
          label: "Steam",
          icon: "steam",
        },
      ],
    },
  ],
};

export const description = profile.description;
