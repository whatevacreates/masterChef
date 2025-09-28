import Image from "next/image";

export default function WorkshopImage({
  src,
  alt,
  width = 1280,
  height = 1280,
  priority,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <figure
      className="
        snap-start shrink-0
        w-full
        sm:-mr-[96px] md:-mr-[128px]  
      "
    >
      <div className="overflow-hidden [clip-path:circle(100%_at_50%_100%)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="block w-full h-auto"
          sizes="(max-width: 640px) 85vw, 640px"
          priority={priority}
        />
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
