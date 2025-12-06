import type { Logo } from "../lib/types";

const logos: Logo[] = [
  {
    src: "/images/imgi_5_google.png",
    alt: "google" },
  { src: "/images/imgi_6_netflix.png",
    alt: "netflix" },
  { src: "/images/imgi_7_airbnb.png",
    alt: "airnbnb" },
  { src: "/images/imgi_8_amazon.png",
    alt: "amazon" },
  { src: "/images/imgi_9_facebook.png",
    alt: "facebook" },
  { src: "/images/imgi_10_grab.png",
    alt: "grab" },
];

export default function Partenaires() {
  return (
    <div className="flex flex-col items-center gap-6 mt-14 ">
      <h2 className="text-center text-gray-400 text-lg md:text-xl font-semibold">
        Trusted by 5,000+ Companies Worldwide
      </h2>

      <div className="grid lg:grid-cols-6 grid-cols-3 items-center">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo.src}
            alt={logo.alt}
            className="w-[50%] h-auto object-contain mx-auto"
          />
        ))}
      </div>
    </div>
  );
}
