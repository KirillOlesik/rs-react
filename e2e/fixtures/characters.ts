import type { Character } from '../../src/types/character';

const base = {
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
};

export const page1Characters: Character[] = [
  {
    ...base,
    id: 1,
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    ...base,
    id: 2,
    name: 'Morty Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  },
];

export const page2Characters: Character[] = [
  {
    ...base,
    id: 3,
    name: 'Summer Smith',
    gender: 'Female',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
  },
  {
    ...base,
    id: 4,
    name: 'Beth Smith',
    gender: 'Female',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
  },
];

export const searchRickPage1: Character[] = [
  {
    ...base,
    id: 1,
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  },
  {
    ...base,
    id: 8,
    name: 'Adjudicator Rick',
    status: 'Dead',
    image: 'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
  },
];

export const searchRickPage2: Character[] = [
  {
    ...base,
    id: 244,
    name: 'Rick Prime',
    status: 'Dead',
    image: 'https://rickandmortyapi.com/api/character/avatar/244.jpeg',
  },
  {
    ...base,
    id: 632,
    name: 'Tiny Rick',
    image: 'https://rickandmortyapi.com/api/character/avatar/632.jpeg',
  },
];

export const characterById: Record<number, Character> = {
  1: page1Characters[0],
  2: page1Characters[1],
  3: page2Characters[0],
  4: page2Characters[1],
  5: {
    ...base,
    id: 5,
    name: 'Jerry Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
  },
  8: searchRickPage1[1],
  244: searchRickPage2[0],
  632: searchRickPage2[1],
};
