import React, { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./ui/carousel";
import { fashionBanners } from "../data/fashionBanners";

const FashionBannerCarousel: React.FC = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect as any);
    };
  }, [api]);

  useEffect(() => {
    if (!api || fashionBanners.length <= 1) return;
    let paused = false;
    const root = document.querySelector(".fashion-banner-carousel");
    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    root?.addEventListener("mouseenter", onEnter);
    root?.addEventListener("mouseleave", onLeave);

    const id = setInterval(() => {
      if (!paused) {
        if (api.canScrollNext()) api.scrollNext();
        else api.scrollTo(0);
      }
    }, 5000);

    return () => {
      clearInterval(id);
      root?.removeEventListener("mouseenter", onEnter);
      root?.removeEventListener("mouseleave", onLeave);
    };
  }, [api, fashionBanners.length]);

  const handleBannerClick = (link?: string) => {
    if (link) {
      window.location.href = link;
    }
  };

  const go = (i: number) => api?.scrollTo(i);

  return (
    <div
      className="fashion-banner-carousel relative w-full overflow-hidden bg-gradient-to-r from-pink-500 to-purple-600"
      style={{ height: "clamp(12rem, 35vw, 24rem)" }}
    >
      <Carousel
        opts={{ align: "start", loop: true }}
        setApi={setApi}
        className="w-full h-full"
      >
        <CarouselContent className="h-full -ml-0">
          {fashionBanners.map((banner, i) => (
            <CarouselItem
              key={banner.id}
              className="h-full basis-full pl-0 cursor-pointer"
              onClick={() => handleBannerClick(banner.link)}
            >
              <div className="relative w-full h-full">
                <img
                  src={banner.imageUrl}
                  alt={banner.title}
                  className="w-full h-full object-cover block"
                  loading={i === 0 ? "eager" : "lazy"}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/placeholder.svg";
                  }}
                />
                {/* Overlay with gradient for text visibility */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute inset-0 z-10 flex items-end justify-start px-4 md:px-8 pb-4 md:pb-8">
                  <div className="text-white">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                      {banner.title}
                    </h2>
                    {banner.description && (
                      <p className="text-sm sm:text-base md:text-lg text-white/95 drop-shadow-md">
                        {banner.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {fashionBanners.length > 1 && (
          <>
            <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white border-none backdrop-blur z-20" />
            <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white border-none backdrop-blur z-20" />
          </>
        )}
      </Carousel>

      {/* Dots */}
      {fashionBanners.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-30">
          {fashionBanners.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current
                  ? "bg-white scale-110"
                  : "bg-white/60 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FashionBannerCarousel;
