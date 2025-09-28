import Image from "next/image";

export default function EventImage(props: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const { src, alt, width = 1280, height = 1280, priority } = props;

  return (
    <figure
      className="
        snap-start shrink-0 pl-10 pt-10
        w-[85vw] sm:w-[520px] md:w-[640px]
      "
    >
      <div className="rounded-full overflow-hidden ">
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
