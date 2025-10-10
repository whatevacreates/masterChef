export default function OfferTextTemplate(props: { title: string; body: string, headlineColour: 'text-blue-mid1' }) {
  const { title, body, headlineColour } = props;

  console.log("💋💋------headline colour: " , headlineColour);
  return (
    <article
      className="
        snap-start shrink-0
        w-full
        flex flex-col justify-center pl-[3rem] pr-[8rem]
      "
    >

  <svg className="mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 12" width="100" height="12">
  <rect width="80" height="8" rx="4" fill="#f2e9db" />
</svg>

      <p
  className={`font-sans font-bold text-2xl mb-3  ${headlineColour}`}>{title}</p>
      <p className="font-sans font-bold text-body text-cocoa-700 text-sand-200">{body}</p>
    </article>
  );
}
