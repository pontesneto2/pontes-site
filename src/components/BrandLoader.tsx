import Image from "next/image";
import SpinnerRing from "@/components/SpinnerRing";

/** Loading ring with the brand glyph at its center. */
export default function BrandLoader({ size = "lg" }: { size?: "sm" | "lg" }) {
  return (
    <div className="relative flex items-center justify-center">
      <SpinnerRing size={size} />
      <Image
        src="/icons/glyph.png"
        alt=""
        width={130}
        height={192}
        priority
        className={`absolute w-auto ${size === "lg" ? "h-6" : "h-[18px]"}`}
      />
    </div>
  );
}
