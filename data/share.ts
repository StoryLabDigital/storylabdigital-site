import type { Metadata } from "next";

export const shareImage = {
  url: "/og/storylabdigital-share.jpg",
  width: 1200,
  height: 630,
  alt: "StoryLabDigital: animated films and learning people remember. Quill, Employee #1, with a film still and a sticky note.",
};

export const kidsShareImage = {
  url: "/og/storylabdigital-kids-share.jpg",
  width: 1200,
  height: 630,
  alt: "StoryLabDigital Kids: big adventures for little minds. Little Wild Explorers printable animal books, ages 3 to 6.",
};

export const saveSquadShareImage = {
  url: "/og/save-squad-share.jpg",
  width: 1200,
  height: 630,
  alt: "Save Squad: an animated learning series for Alexforbes, by StoryLabDigital.",
};

type ShareImage = { url: string; width: number; height: number; alt: string };

/**
 * Open Graph and X (Twitter) settings for one page, so its link preview
 * shows its own title, description and image on every platform.
 */
export function share({
  title,
  description,
  path,
  image = shareImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: ShareImage;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      locale: "en_ZA",
      siteName: "StoryLabDigital",
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
