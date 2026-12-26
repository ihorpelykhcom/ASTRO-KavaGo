export interface ProductSpec {
  label: string;
  value: string;
}

export interface CoffeeProduct {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  tagline: string;
  price: number; // in UAH
  originalPrice?: number; // in UAH
  amountKopecks: number; // in kopecks for PayMock
  weight: string;
  roast: string;
  blend: string;
  image: string;
  imageBg: string;
  accentColor: string;
  accentHover: string;
  descriptionColor: string;
  description: string;
  flavorNotes: string[];
  specs: ProductSpec[];
}

export const PRODUCTS: Record<string, CoffeeProduct> = {
  'kava-and-go-classic': {
    id: 'kava-and-go-classic',
    name: 'Kava & Go Classic',
    title: 'Kava & Go Classic 100% Arabica',
    subtitle: '100% арабіка · Середнє обсмаження',
    tagline: 'Шоколад · Карамель · Горіх',
    price: 275,
    originalPrice: 320,
    amountKopecks: 27500,
    weight: '250 г',
    roast: 'Середнє',
    blend: '100% арабіка',
    image: '/images/kava-classic-pack.webp',
    imageBg: '#2C1810',
    accentColor: '#8A4B29',
    accentHover: '#713B1F',
    descriptionColor: '#4A2E1E',
    description:
      'Добірні зерна 100% арабіки дбайливого середнього обсмаження. Оксамитовий смак із нотами темного шоколаду, карамелі та легким горіховим післясмаком. Однаково добрий чорним і з молоком.',
    flavorNotes: ['Шоколад', 'Карамель', 'Горіх'],
    specs: [
      { label: 'Обсмаження', value: 'Середнє' },
      { label: 'Склад', value: '100% арабіка' },
      { label: 'Добавки', value: 'Без домішок' },
      { label: 'Фасування', value: '250 г' },
    ],
  },
  'kava-and-go-hazelnut': {
    id: 'kava-and-go-hazelnut',
    name: 'Kava & Go Hazelnut',
    title: 'Kava & Go Hazelnut Arabica',
    subtitle: 'Натуральний фундук · Середнє обсмаження',
    tagline: 'Смажений фундук · Прянощі · Вершковий баланс',
    price: 290,
    originalPrice: 340,
    amountKopecks: 29000,
    weight: '250 г',
    roast: 'Середнє',
    blend: 'Арабіка з фундуком',
    image: '/images/kava-hazelnut-pack.webp',
    imageBg: '#33412E',
    accentColor: '#4B6144',
    accentHover: '#3A4D34',
    descriptionColor: '#33412E',
    description:
      'Вишукана арабіка з теплим ароматом смаженого фундука та м’якими пряними нотами. Вершковий збалансований смак для спокійного ранку або кава-паузи впродовж дня.',
    flavorNotes: ['Смажений фундук', 'Прянощі', 'Вершковий баланс'],
    specs: [
      { label: 'Обсмаження', value: 'Середнє' },
      { label: 'Профіль', value: 'Фундук' },
      { label: 'Барвники', value: 'Без штучних' },
      { label: 'Фасування', value: '250 г' },
    ],
  },
};
