export interface Book {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  imageUrl: string;
  features: string[];
  buyUrl: string;
}

export const BOOKS: Book[] = [
  {
    id: "trumboken-1",
    title: "Del 1",
    subtitle: "För nybörjare",
    description: "En grundläggande spelbok för dig som vill börja spela trummor. Här lär du dig grunderna i teknik, koordination och notläsning genom roliga övningar och låtar.",
    price: "249 kr",
    imageUrl: "/images/Trumboken-wire-o-SNEDA-1.jpg",
    features: [
      "Grundläggande koordination",
      "Lär dig notläsning",
      "Roliga spelövningar",
      "Passar alla åldrar",
      "Knep & knåp pysselsidor",
      "Övningslåtar",
      "Videolektioner till varje sida",
      "Hundratals låtförslag i Spotify-spellistor"
    ],
    buyUrl: "https://www.notposten.se/sok?freetext=trumboken"
  },
  {
    id: "trumboken-2",
    title: "Del 2",
    subtitle: "Fortsättning",
    description: "Fortsättningsboken som tar dig vidare med andra komp, fills och olika genrer. Utveckla din spelteknik och musikalitet.",
    price: "269 kr",
    imageUrl: "/images/Trumboken-wire-o-SNEDA-2.jpg",
    features: [
      "Genrestudier",
      "Spelförståelse",
      "Passar alla åldrar",
      "Knep & knåp pysselsidor",
      "Övningslåtar",
      "Videolektioner till varje sida",
      "Hundratals låtförslag i Spotify-spellistor"
    ],
    buyUrl: "https://www.notposten.se/sok?freetext=trumboken"
  },
  {
    id: "trumboken-3",
    title: "Del 3",
    subtitle: "Avancerad nivå",
    description: "För dig som vill fördjupa ditt trumspel och bemästra trumsetet. Du får utforska fler genrer, öva på polyrytmer och udda taktarter, vässa din timing och utveckla ditt musikaliska uttryck genom dynamik, frasering och artikulation. Det ger dig verktyg för ett mer nyanserat trumspel.",
    price: "289 kr",
    imageUrl: "/images/Trumboken-wire-o-SNEDA-3_1.jpg",
    features: [
      "Polyrytmer",
      "Udda taktarter",
      "Musikaliskt uttryck",
      "Komplex koordination",
      "Övningslåtar",
      "Stilstudier",
      "Fördjupad teknik"
    ],
    buyUrl: "https://www.notposten.se/sok?freetext=trumboken"
  }
];
