import Image, { type StaticImageData } from "next/image";

type Props = {
  img: StaticImageData;
  alt: string;
  handle: string;
  caption: string;
  likes: string;
  comments: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

/** A phone showing an Instagram-style Reel: a sample of the work we make with creators. */
export default function PhoneReel({ img, alt, handle, caption, likes, comments, className = "", sizes = "260px", eager = false }: Props) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-screen">
        <Image src={img} alt={alt} fill placeholder="blur" sizes={sizes} className="phone-img" loading={eager ? "eager" : undefined} />
        <div className="phone-shade" />
        <div className="phone-top"><span>Reels</span><span aria-hidden="true">◎</span></div>
        <ul className="phone-rail" aria-hidden="true">
          <li><b>♥</b>{likes}</li>
          <li><b>●</b>{comments}</li>
          <li><b>➤</b></li>
        </ul>
        <div className="phone-meta">
          <p className="phone-handle"><span className="phone-avatar" aria-hidden="true" />{handle}<span className="phone-follow">Follow</span></p>
          <p className="phone-partner">Paid partnership with <b>your brand</b></p>
          <p className="phone-caption">{caption}</p>
        </div>
      </div>
    </figure>
  );
}
