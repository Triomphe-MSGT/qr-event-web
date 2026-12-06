import Link from "next/link";
import Image from "next/image";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className={`logo ${light ? "logo--light" : ""}`} aria-label="QR-Event, accueil">
      <Image src="/logo.png" alt="" width={38} height={38} className="logo__mark" priority />
      <span className="logo__word">QR-Event</span>
    </Link>
  );
}
