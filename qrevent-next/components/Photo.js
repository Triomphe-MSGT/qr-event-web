import Image from "next/image";
import { PHOTOS } from "@/lib/site";

// Photo plein cadre : le parent doit être en position relative avec une hauteur.
export default function Photo({ name, alt, priority = false, sizes = "100vw", position = "center" }) {
  return (
    <Image
      src={PHOTOS[name]}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
}
