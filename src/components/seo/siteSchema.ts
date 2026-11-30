import type { SiteConfig } from "@/lib/siteSettings";
import { SITE_URL } from "@/utils/getBaseUrl";

export const PERSON_ID = `${SITE_URL}/#person`;
export const ORG_ID = `${SITE_URL}/#organization`;
/** the practice as an Organization (brand, socials), next to the LegalService */
export const BRAND_ID = `${SITE_URL}/#brand`;

/** Person + professional service + website: shared by every page. */
export const siteSchema = (locale: string, site: SiteConfig) => {
  const sameAs = [
    ...site.socialLinks.map(l => l.href),
    ...(site.googleReviewsUrl ? [site.googleReviewsUrl] : []),
  ].filter(href => href.startsWith("http"));
  const uk = locale === "uk";
  const phone = `+${site.phone.replace(/\D/g, "")}`;
  const address = {
    "@type": "PostalAddress",
    addressLocality: uk ? "Київ" : "Киев",
    addressCountry: "UA",
  };
  const image = `${SITE_URL}/images/seo-default.webp`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: uk ? "Олександр Ситников" : "Александр Сытников",
        jobTitle: uk
          ? "Адвокат, суддя Вищого адміністративного суду України у відставці"
          : "Адвокат, судья Высшего административного суда Украины в отставке",
        url: `${SITE_URL}/${locale}`,
        image: `${SITE_URL}/images/homepage/home-hero-person-hq.webp`,
        email: site.email,
        telephone: phone,
        knowsAbout: uk
          ? [
              "Адміністративне право",
              "Адміністративний процес",
              "Касація",
              "Податкові спори",
              "Судова промова",
            ]
          : [
              "Административное право",
              "Административный процесс",
              "Кассация",
              "Налоговые споры",
              "Судебная речь",
            ],
        memberOf: {
          "@type": "Organization",
          name: uk
            ? "Академія адміністративно-правових наук України"
            : "Академия административно-правовых наук Украины",
        },
        award: uk
          ? [
              "Академік Академії адміністративно-правових наук України (2024)",
              "Почесний знак Вищого адміністративного суду України «За вагомий внесок у розвиток правосуддя» (2012)",
              "Подяка Національної асоціації адвокатів України (2020)",
              "Грамота Академії суддів України (2008)",
            ]
          : [
              "Академик Академии административно-правовых наук Украины (2024)",
              "Почётный знак Высшего административного суда Украины «За весомый вклад в развитие правосудия» (2012)",
              "Благодарность Национальной ассоциации адвокатов Украины (2020)",
              "Грамота Академии судей Украины (2008)",
            ],
        sameAs,
      },
      {
        "@type": "LegalService",
        "@id": ORG_ID,
        name: uk
          ? "Олександр Ситников — адвокат"
          : "Александр Сытников — адвокат",
        url: `${SITE_URL}/${locale}`,
        image,
        // optional for Google's local business result; without it the Rich
        // Results Test shows a warning
        priceRange: "$$",
        telephone: phone,
        email: site.email,
        founder: { "@id": PERSON_ID },
        parentOrganization: { "@id": BRAND_ID },
        areaServed: { "@type": "Country", name: "Ukraine" },
        address,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
        sameAs,
      },
      {
        "@type": "Organization",
        "@id": BRAND_ID,
        name: uk ? "Олександр Ситников" : "Александр Сытников",
        url: `${SITE_URL}/${locale}`,
        logo: `${SITE_URL}/apple-icon.png`,
        image,
        address,
        email: site.email,
        telephone: phone,
        founder: { "@id": PERSON_ID },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: phone,
          email: site.email,
          contactType: "customer service",
          availableLanguage: ["uk", "ru"],
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "sitnikov.com.ua",
        inLanguage: ["uk", "ru"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
};
