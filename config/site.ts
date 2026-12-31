export const site = {
  name: "Hotel Celestial Casa",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://celestialcasa.in",
  officialContact: "https://celestialcasa.in/Contact-us.aspx",
  ogImage: "/images/hotel/banquet-one.webp",
  address: "CC-4, Sector M, Ashiyana, Lucknow, Uttar Pradesh",
  socialLinks: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL,
  },
} as const;
