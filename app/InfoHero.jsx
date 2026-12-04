import Link from "next/link";
import Image from "next/image";
export default function InfoHero({
  title,
  section,
  intro,
  photo,
  photoSrc,
  alt,
  children,
}) {
  return (
    <section className="info-hero">
      <div className="wrap info-hero-inner">
        <div>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{section}</span>
          </nav>
          <h1>{title}</h1>
          <p>{intro}</p>
          {children}
        </div>
        <div className="info-photo">
          <Image
            src={photoSrc || "/images/" + photo + ".jpg"}
            alt={alt}
            fill
            sizes="(max-width: 700px) 90vw, 35vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
