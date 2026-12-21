import { test, expect } from '@playwright/test';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  species: 'Human',
  status: 'Alive',
  image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
  gender: 'Male',
  origin: { name: 'Earth' },
  location: { name: 'Citadel' },
  episode: ['1', '2'],
};

const morty = { ...rick, id: 2, name: 'Morty Smith' };
const summer = { ...rick, id: 3, name: 'Summer Smith', gender: 'Female' };

test.beforeEach(async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character/**', async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname === '/api/character/1') {
      await route.fulfill({ json: rick });
      return;
    }

    const pageNumber = url.searchParams.get('page');
    const name = url.searchParams.get('name');
    if (url.pathname !== '/api/character/') {
      await route.fulfill({ status: 404 });
      return;
    }

    let results = [rick, morty];

    if (pageNumber === '2') {
      results = [summer];
    } else if (name === 'rick') {
      results = [rick];
    }

    await route.fulfill({
      json: { info: { pages: name ? 1 : 2 }, results },
    });
  });
});

test('displays a 404 page for unknown routes and returns to catalog', async ({ page }) => {
  await page.goto('/unknown');
  await expect(page.getByRole('heading', { name: '404 page' })).toBeVisible();

  await page.getByRole('link', { name: 'Back to catalog' }).click();

  await expect(page.getByRole('heading', { name: 'Character Catalog' })).toBeVisible();
  await expect(page).toHaveURL('/?page=1');
});

test('navigates between catalog pages', async ({ page }) => {
  await page.goto('/');

  const nextButton = page.getByRole('button', { name: 'Next page' });
  const previousButton = page.getByRole('button', { name: 'Previous page' });
  const rickHeading = page.getByRole('heading', { name: 'Rick Sanchez' });
  const summerHeading = page.getByRole('heading', { name: 'Summer Smith' });

  await expect(previousButton).toBeDisabled();
  await expect(rickHeading).toBeVisible();

  await nextButton.click();
  await expect(page).toHaveURL('/?page=2');
  await expect(page.getByText('Current page: 2 of 2')).toBeVisible();
  await expect(summerHeading).toBeVisible();
  await expect(rickHeading).not.toBeVisible();
  await expect(nextButton).toBeDisabled();

  await previousButton.click();
  await expect(page).toHaveURL('/?page=1');
  await expect(page.getByText('Current page: 1 of 2')).toBeVisible();
  await expect(rickHeading).toBeVisible();
  await expect(summerHeading).not.toBeVisible();
});

test('searches for characters and resets pagination', async ({ page }) => {
  await page.goto('/?page=2');
  await expect(page.getByText('Current page: 2 of 2')).toBeVisible();

  await page.getByRole('searchbox').fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page).toHaveURL(
    (url) => url.searchParams.get('page') === '1' && url.searchParams.get('search') === 'rick',
  );
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  await expect(page.getByText('Morty Smith', { exact: true })).not.toBeVisible();
});

test('opens and closes character details without losing the search', async ({ page }) => {
  await page.goto('/?page=1&search=rick');

  const details = page.getByRole('complementary');
  const card = page.getByRole('list').getByRole('heading', { name: 'Rick Sanchez' });

  await expect(details).not.toBeVisible();
  await card.click();

  await expect(page).toHaveURL('/character/1?page=1&search=rick');
  await expect(details).toBeVisible();
  await expect(card).toBeVisible();
  await expect(details.getByText('Gender: Male')).toBeVisible();
  await expect(details.getByText('Species: Human')).toBeVisible();

  await details.getByRole('link', { name: /close/iu }).click();

  await expect(details).not.toBeVisible();
  await expect(page).toHaveURL('/?page=1&search=rick');
  await expect(card).toBeVisible();
});
