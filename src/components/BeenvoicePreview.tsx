import Image from "next/image";

export function BeenvoicePreview({ priority = false }: { priority?: boolean }) {
  return (
    <div className="beenvoice-devices">
      <div className="product-device product-ipad">
        <Image
          className="device-screen"
          src="/portfolio/beenvoice-ipad.png"
          alt="beenvoice’s iPad dashboard"
          fill
          sizes="(max-width: 700px) 65vw, 30vw"
          priority={priority}
        />
        <Image
          className="device-bezel"
          src="/portfolio/ipad-pro-bezel.png"
          alt=""
          fill
          sizes="(max-width: 700px) 65vw, 30vw"
          priority={priority}
        />
      </div>
      <div className="product-device product-iphone">
        <Image
          className="device-screen"
          src="/portfolio/beenvoice-timer.webp"
          alt="beenvoice’s iPhone time tracker"
          fill
          sizes="(max-width: 700px) 25vw, 15vw"
          priority={priority}
        />
        <Image
          className="device-bezel"
          src="/portfolio/iphone-17-pro-bezel.png"
          alt=""
          fill
          sizes="(max-width: 700px) 25vw, 15vw"
          priority={priority}
        />
      </div>
    </div>
  );
}
