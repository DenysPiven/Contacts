import type { Metadata } from "next";
import { ProfilePage } from "@/components/ProfilePage";
import { description, jobTitle, profile } from "@/lib/profile";
import { name, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: name,
  description,
  keywords: [
    name,
    "DenysPiven",
    "PivDen2000",
    jobTitle,
    "Java",
    "Spring Boot",
    "AWS",
    "microservices",
  ],
  openGraph: {
    title: name,
    description,
    url: siteUrl,
  },
  alternates: {
    canonical: siteUrl,
  },
  twitter: {
    title: name,
    description,
  },
};

export default function Home() {
  return <ProfilePage profile={profile} />;
}
