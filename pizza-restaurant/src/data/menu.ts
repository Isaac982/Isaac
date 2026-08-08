import type { PizzaItem } from '../types/menu';

export const menuItems: PizzaItem[] = [
  {
    id: 'margherita-nobre',
    name: 'Margherita Nobre',
    description:
      'A clássica reinventada com tomates San Marzano, muçarela de búfala e manjericão colhido na hora.',
    ingredients: ['Tomate San Marzano', 'Muçarela de búfala', 'Manjericão fresco', 'Azeite extravirgem'],
    price: 'R$ 68',
    tag: 'Best seller',
  },
  {
    id: 'tartufo-nero',
    name: 'Tartufo Nero',
    description:
      'Creme de trufas negras, fontina derretida e lascas de parmesão envelhecido 24 meses.',
    ingredients: ['Creme de trufa negra', 'Fontina', 'Parmesão 24 meses', 'Mel trufado'],
    price: 'R$ 94',
    tag: 'Edição limitada',
  },
  {
    id: 'diavola-rustica',
    name: 'Diavola Rustica',
    description:
      'Calabresa artesanal picante, pimenta biquinho e mel apimentado sobre massa de fermentação natural.',
    ingredients: ['Calabresa artesanal', 'Pimenta biquinho', 'Mel apimentado', 'Orégano fresco'],
    price: 'R$ 74',
  },
  {
    id: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    description:
      'Gorgonzola, provolone defumado, parmesão e muçarela em camadas generosas com finalização de nozes.',
    ingredients: ['Gorgonzola', 'Provolone defumado', 'Parmesão', 'Nozes caramelizadas'],
    price: 'R$ 82',
  },
  {
    id: 'burrata-do-vale',
    name: 'Burrata do Vale',
    description:
      'Burrata cremosa ao centro, tomates confitados e pesto de manjericão feito na hora.',
    ingredients: ['Burrata artesanal', 'Tomate confitado', 'Pesto de manjericão', 'Rúcula selvagem'],
    price: 'R$ 89',
    tag: 'Favorita da casa',
  },
  {
    id: 'funghi-selvagem',
    name: 'Funghi Selvagem',
    description:
      'Mix de cogumelos porcini e shiitake salteados na manteiga com ervas, sobre creme de queijo taleggio.',
    ingredients: ['Porcini', 'Shiitake', 'Creme de taleggio', 'Tomilho fresco'],
    price: 'R$ 79',
  },
];
