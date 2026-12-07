export type Table = {
  id: number
  name: string
  category: string
  description: string
  material: string
  size: string
  price: number
  inStock: boolean
  shape: 'rect' | 'round'
  color: string
}

export const tables: Table[] = [
  {
    id: 1,
    name: 'Берген',
    category: 'Обеденный',
    description: 'Просторный стол для семьи из шести человек.',
    material: 'Массив дуба',
    size: '160 × 90 × 75 см',
    price: 189900,
    inStock: true,
    shape: 'rect',
    color: '#b07d4a',
  },
  {
    id: 2,
    name: 'Лофт',
    category: 'Письменный',
    description: 'Рабочий стол на металлическом каркасе.',
    material: 'ЛДСП и сталь',
    size: '120 × 60 × 75 см',
    price: 54900,
    inStock: true,
    shape: 'rect',
    color: '#6b4f3a',
  },
  {
    id: 3,
    name: 'Луна',
    category: 'Кухонный',
    description: 'Круглый стол для небольшой кухни.',
    material: 'МДФ и бук',
    size: 'Ø 90 × 75 см',
    price: 72500,
    inStock: false,
    shape: 'round',
    color: '#d9c3a3',
  },
  {
    id: 4,
    name: 'Нордик',
    category: 'Журнальный',
    description: 'Низкий столик в скандинавском стиле.',
    material: 'Ясень',
    size: 'Ø 70 × 45 см',
    price: 38900,
    inStock: true,
    shape: 'round',
    color: '#c99a66',
  },
  {
    id: 5,
    name: 'Орех Премиум',
    category: 'Переговорный',
    description: 'Большой стол для офиса или переговорной.',
    material: 'Шпон ореха',
    size: '240 × 110 × 76 см',
    price: 315000,
    inStock: true,
    shape: 'rect',
    color: '#5a3825',
  },
]
