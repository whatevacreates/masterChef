export default function CateringText(props: { title: string; body: string }) {
  const { title, body } = props;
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

      <p className="font-sans font-bold  text-2xl text-blue-dark mb-3">{title}</p>
      <p className="font-sans font-bold text-body text-cocoa-700 text-sand-200">{body}</p>
    </article>
  );
}
