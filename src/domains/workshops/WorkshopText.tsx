export default function WorkshopText(props: { title: string; body: string }) {
  const { title, body } = props;
  return (
    <article
      className="
        snap-start shrink-0
        w-[60vw] sm:w-[520px] md:w-[640px]
        flex flex-col justify-center
      "
    >
      <h3 className="font-sans font-bold  text-2xl text-blue-mid1 mb-3">{title}</h3>
      <p className="font-sans font-bold text-body text-cocoa-700">{body}</p>
    </article>
  );
}
