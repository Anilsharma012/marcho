/**
 * Local Fashion Banners Data
 * Used for home page carousel
 */

export interface FashionBanner {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link?: string;
  sortOrder: number;
}

export const fashionBanners: FashionBanner[] = [
  {
    id: "fashion-banner-1",
    title: "BIG SALE!",
    description: "Up to 50% off on selected items",
    imageUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fb488bfea2e6f4104826481ad0f65b859%2Fc5e48a9af97b476f9825c67a6e357f47?format=webp&width=800",
    link: "/marco-fashion",
    sortOrder: 1,
  },
  {
    id: "fashion-banner-2",
    title: "Fashion Sale",
    description: "Exclusive collection now available",
    imageUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fb488bfea2e6f4104826481ad0f65b859%2Fa2ed7219d9e244a5acd6bbc7e41a3db0?format=webp&width=800",
    link: "/marco-fashion",
    sortOrder: 2,
  },
  {
    id: "fashion-banner-3",
    title: "Find Your Style",
    description: "Discover the perfect look for you",
    imageUrl:
      "https://cdn.builder.io/api/v1/image/assets%2Fb488bfea2e6f4104826481ad0f65b859%2F35336f8a1ba045c8a1059e843adc4bc1?format=webp&width=800",
    link: "/marco-fashion",
    sortOrder: 3,
  },
];
