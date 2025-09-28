export type Events = {
  image: { src: string; alt: string; width?: number; height?: number };
  text: { title: string; body: string };
};

export const events: Events[] = [
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Warsztat – letnie warzywa" },
    text: {
      title: "Event headline",
      body:
        "Kameralne spotkanie oparte na lokalnych produktach.\n" +
        "Wspólne gotowanie, degustacja i materiały PDF po wydarzeniu.",
    },
  },
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Fermentacja i ogień" },
    text: {
      title: "Event headline",
      body:
        "Wprowadzenie do fermentacji, sosów i pracy z ogniem.\n" +
        "Przepisy do zabrania + konsultacje 1:1.",
    },
  },
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Kuchnia nadmorska" },
    text: {
      title: "Event headline",
      body:
        "Ryby, owoce morza i proste techniki.\n" +
        "Smaki inspirowane podróżą i surfingiem.",
    },
  },
];
