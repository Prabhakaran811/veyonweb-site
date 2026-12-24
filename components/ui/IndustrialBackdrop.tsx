import Image from "next/image";

export type IndustrialBackground = "factory" | "engineering" | "connected";

const backgrounds: Record<IndustrialBackground, string> = {
  factory: "/images/backgrounds/manufacturing-floor.webp",
  engineering: "/images/backgrounds/engineering-workbench.webp",
  connected: "/images/backgrounds/connected-controls.webp",
};

export default function IndustrialBackdrop({ scene, preload = true }: { scene: IndustrialBackground; preload?: boolean }) {
  return (
    <div aria-hidden="true" className="industrial-backdrop">
      <Image src={backgrounds[scene]} alt="" fill sizes="100vw" preload={preload} className="object-cover object-[68%_center]" />
      <div className="industrial-backdrop-overlay" />
    </div>
  );
}
