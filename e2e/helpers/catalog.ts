import { expect, type Page } from '@playwright/test';
import {
  characterById,
  page1Characters,
  page2Characters,
  searchRickPage1,
  searchRickPage2,
} from '../fixtures/characters';

type MockOptions = {
  failList?: boolean;
  failDetail?: boolean;
};

export async function mockCharactersApi(page: Page, options: MockOptions = {}): Promise<void> {
  await page.route('**/api/character**', async (route) => {
    const url = new URL(route.request().url());
    const pathname = url.pathname;

    const detailMatch = pathname.match(/\/character\/(\d+)$/);
    if (detailMatch) {
      if (options.failDetail) {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Server error' }),
        });
        return;
      }

      const id = Number(detailMatch[1]);
      const character = characterById[id];
      if (!character) {
        await route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Character not found' }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(character),
      });
      return;
    }

    if (options.failList) {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Server error' }),
      });
      return;
    }

    const name = url.searchParams.get('name');
    const pageNumber = Number(url.searchParams.get('page') ?? '1');

    if (name) {
      const query = name.toLowerCase();

      if (query.includes('zzz') || query.includes('empty')) {
        await route.fulfill({
          status: 404,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'There is nothing here' }),
        });
        return;
      }

      if (query.includes('rick')) {
        const results = pageNumber === 2 ? searchRickPage2 : searchRickPage1;
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            info: { count: 4, pages: 2, next: null, prev: null },
            results,
          }),
        });
        return;
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          info: {
            count: page1Characters.length,
            pages: 1,
            next: null,
            prev: null,
          },
          results: page1Characters,
        }),
      });
      return;
    }

    const results = pageNumber === 2 ? page2Characters : page1Characters;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        info: {
          count: 4,
          pages: 2,
          next: pageNumber === 1 ? 'https://rickandmortyapi.com/api/character?page=2' : null,
          prev: pageNumber === 2 ? 'https://rickandmortyapi.com/api/character?page=1' : null,
        },
        results,
      }),
    });
  });
}

export async function expectUrlParam(page: Page, key: string, value: string): Promise<void> {
  await expect.poll(() => new URL(page.url()).searchParams.get(key)).toBe(value);
}
