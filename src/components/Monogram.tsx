import Image from "next/image";

export function Monogram() {
  return (
    <Image
      className="monogram"
      src="/monogram.svg"
      alt=""
      width={120}
      height={120}
      aria-hidden="true"
    />
  );
}
