import { LocalizedFullContent, LocalizedString, SanityImage } from "./shared";

export type PublicationItem = {
  seoTitle?: { uk?: string; ru?: string };
  seoDescription?: { uk?: string; ru?: string };
  title: LocalizedString;
  previewImage?: SanityImage;
  mainImage?: SanityImage;
  mainImageMobile?: SanityImage;
  slug: string;
  description: LocalizedString;
  content: LocalizedFullContent;
  gallery?: SanityImage[];
};

export type AnnouncementItem = {
  title: LocalizedString;
  previewImage?: SanityImage;
  description: LocalizedString;
  startDate: string;
  eventType?: "webinar" | "saturday-school" | "course-start" | "other";
  format?: "online" | "offline";
  place?: string;
  /** UAH; 0 = free, undefined = not shown */
  price?: number;
  registrationUrl?: string;
};
