import { expect, test } from '@playwright/test';

test('root opens the public election information home', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveURL(/\/overview$/);
	await expect(page.getByRole('heading', { name: /One nation/ })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Election explorer' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Sign in' })).toHaveCount(0);
});

test('invalid county query falls back to a known county', async ({ page }) => {
	await page.goto('/overview?county=not-a-county');
	await expect(page.getByLabel('Select county')).toHaveValue('042');
	await expect(page.getByRole('link', { name: 'Explore Kisumu' })).toBeVisible();
});

test('candidate details are not collected or reported as submitted', async ({ page }) => {
	await page.goto('/candidate-submission');
	await expect(page.getByRole('heading', { name: 'Candidate submissions unavailable' })).toBeVisible();
	await expect(page.locator('form')).toHaveCount(0);
	const stored = await page.evaluate(() => localStorage.getItem('kwankura-candidate-submissions-v1'));
	expect(stored).toBeNull();
});

test('accounts and predictions do not expose browser-only wallet features', async ({ page }) => {
	await page.goto('/login');
	await expect(page.getByRole('heading', { name: 'Accounts unavailable' })).toBeVisible();
	await expect(page.locator('input')).toHaveCount(0);

	await page.goto('/predictions');
	await expect(page.getByRole('heading', { name: 'Predictions unavailable' })).toBeVisible();
	await expect(page.getByText(/No candidate markets, odds, tickets, or wallet balances/)).toBeVisible();
});
