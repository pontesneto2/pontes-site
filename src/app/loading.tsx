import BrandLoader from "@/components/BrandLoader";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08080b]">
      <BrandLoader size="sm" />
    </div>
  );
}
