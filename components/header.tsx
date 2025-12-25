import Image from "next/image";

export function Header() {
  return (
    <header className="w-full">
      <div className="relative w-full h-24 sm:h-48 md:h-56 lg:h-60">
        <Image
          src="/header-banner.jpg"
          alt="Winfix online gaming banner with sports and casino offers"
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 80vw, 1200px"
          placeholder="blur"
          blurDataURL="/header-banner.jpg"
          className="object-cover"
        />
      </div>
    </header>
  );
}
