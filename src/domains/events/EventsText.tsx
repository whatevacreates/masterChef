export default function EventsText(props: { title: string; body: string }) {
  const { title, body } = props;
  return (
    <article
      className="
        snap-start shrink-0
        w-[50vw] sm:w-[520px] md:w-[640px]
        flex flex-col justify-center border-1 border-red-300
      "
    >
      <p className="font-sans font-bold  text-2xl text-blue-mid1 mb-3">{title}</p>
      <p className="font-sans font-bold text-body text-cocoa-700">{body}</p>
    </article>
  );
}
