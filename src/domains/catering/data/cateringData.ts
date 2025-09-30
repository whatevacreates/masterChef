export type Catering = {
  image: { src: string; alt: string; width?: number; height?: number };
  text: { title: string; body: string };
};


export const catering: Catering[] = [
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Warsztat – letnie warzywa" },
    text: {
      title: "Letnie warzywa & techniki live",
      body:
        "Kameralne spotkanie oparte na lokalnych produktach.\n" +
        "Wspólne gotowanie, degustacja i materiały PDF po wydarzeniu.",
    },
  },
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Fermentacja i ogień" },
    text: {
      title: "Fermentacja & Ogień",
      body:
        "Wprowadzenie do fermentacji, sosów i pracy z ogniem.\n" +
        "Przepisy do zabrania + konsultacje 1:1.",
    },
  },
  {
    image: { src: "/images/invest_komfort_x_dom_kultury_chalupy_6.jpg", alt: "Kuchnia nadmorska" },
    text: {
      title: "Kuchnia nadmorska",
      body:
        "Ryby, owoce morza i proste techniki.\n" +
        "Smaki inspirowane podróżą i surfingiem.",
    },
  },
];
