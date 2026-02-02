
import React from 'react';
import { SystemUpdate } from './types';

export const UPDATES: SystemUpdate[] = [
  {
    id: '1',
    category: 'RADAR',
    description: 'Оптимізація алгоритмів детекції низьколітаючих БпЛА типу Shahed-136.',
    status: 'DONE'
  },
  {
    id: '2',
    category: 'CORE',
    description: 'Інтеграція нових джерел даних для підвищення точності траєкторій КР.',
    status: 'DONE'
  },
  {
    id: '3',
    category: 'UI',
    description: 'Впровадження диференційованих маркерів для балістичних та крилатих цілей.',
    status: 'IN_PROGRESS'
  },
  {
    id: '4',
    category: 'ALERTS',
    description: 'Зменшення затримки push-сповіщень до <1.5 секунди.',
    status: 'IN_PROGRESS'
  },
  {
    id: '5',
    category: 'CORE',
    description: 'Масштабування серверної архітектури для роботи під час масованих обстрілів.',
    status: 'DONE'
  }
];
