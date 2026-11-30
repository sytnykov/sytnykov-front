import { client } from "@/lib/sanity";

import { LocalizedString } from "../types/shared";

export type ThanksLetter = {
  url: string;
  /** Image size from the asset metadata: portrait letters and landscape diplomas share one row. */
  width?: number;
  height?: number;
  /** Was a plain string; now localized in the admin. Both shapes are read. */
  author?: string | Partial<LocalizedString>;
  caption?: Partial<LocalizedString>;
};

/** Letters of gratitude and awards (admin: «Подяки та нагороди»), ordered, newest first. */
export const getThanksLetters = async (): Promise<ThanksLetter[]> =>
  client.fetch<ThanksLetter[]>(`
    *[_type == "thanksLetter" && defined(image.asset)]
      | order(coalesce(order, 1e9) asc, _createdAt desc) {
        "url": image.asset->url,
        "width": image.asset->metadata.dimensions.width,
        "height": image.asset->metadata.dimensions.height,
        author,
        caption
      }
  `);
