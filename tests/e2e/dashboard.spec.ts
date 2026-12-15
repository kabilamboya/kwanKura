import { expect, test } from '@playwright/test';

async function startDemoSession(page: import('@playwright/test').Page) {
	await page.goto('/login');
	await page.getByRole('button', { name: /Continue as demo user/ }).click();
	await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();
}

test('dashboard places a validated single bet and records history', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Build your ticket.' })).toBeVisible();
	await page.getByRole('button', { name: /Candidate A/ }).click();
	await expect(page.getByText('KES 120.00')).toBeVisible();

	const stake = page.getByLabel(/Virtual stake/);
	const placeButton = page.getByRole('button', { name: 'Place virtual single' });
	await stake.fill('0');
	await expect(placeButton).toBeDisabled();
	await expect(page.getByRole('alert')).toContainText('between KES 10 and KES 1000');

	await stake.fill('50');
	await expect(placeButton).toBeEnabled();
	await placeButton.click();
	await expect(page.getByRole('status')).toContainText('Placed 1 virtual single bet');
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByText(/Candidate A @ 2.40/)).toBeVisible();
	await expect(page.getByText(/Potential return KES 120.00/)).toBeVisible();
});

test('one pick per category is enforced and multi odds are combined', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /Candidate D/ }).click();
	await page.getByRole('button', { name: /Candidate E/ }).click();
	await expect(page.getByRole('status')).toContainText('One pick per category');
	await expect(page.locator('.ticket-picks').getByText('Candidate D', { exact: true })).toHaveCount(0);
	await expect(page.locator('.ticket-picks').getByText('Candidate E', { exact: true })).toBeVisible();

	await page.getByRole('button', { name: /Candidate A/ }).click();
	await page.getByRole('button', { name: 'Multi', exact: true }).click();
	await expect(page.getByText('4.32', { exact: true })).toBeVisible();
	await page.getByRole('button', { name: 'Place virtual multi' }).click();
	await expect(page.getByRole('status')).toContainText('one virtual multi with 2 picks');
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByText(/Multi · 2 picks/)).toBeVisible();
	await expect(page.getByText(/Odds 4.32/)).toBeVisible();
});

test('multiple single bets charge stake per pick and validate total balance', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /Candidate A/ }).click();
	await page.getByRole('button', { name: /Candidate D/ }).click();
	await page.getByLabel(/Virtual stake/).fill('50');
	await expect(page.getByText('KES 100.00')).toBeVisible();
	await expect(page.getByText('KES 210.00')).toBeVisible();
	await page.getByRole('button', { name: /Place virtual singles/ }).click();
	await expect(page.getByRole('status')).toContainText('2 virtual single bets for KES 100.00 total');
	await expect(page.getByText('KES 2400.00')).toBeVisible();
});

test('overview reports missing official votes and candidate gender data honestly', async ({ page }) => {
	await page.goto('/dashboard');
	await expect(page.getByRole('heading', { name: 'Election overview' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Votes by candidate' })).toBeVisible();
	await expect(page.getByText('No verified vote totals yet')).toBeVisible();
	await expect(page.getByText('Ratio not available')).toBeVisible();
	await expect(page.getByText('Demo odds leader')).toBeVisible();
});

test('saved ticket is persisted and produces a toast without placing a bet', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /Candidate A/ }).click();
	await page.getByRole('button', { name: 'Save ticket' }).click();
	await expect(page.getByRole('status')).toContainText('Ticket saved');
	await expect(page.getByText('KES 2500.00')).toBeVisible();
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByRole('heading', { name: 'Saved tickets' })).toBeVisible();
	await expect(page.getByText(/Candidate A @ 2.40/)).toBeVisible();
});

test('account pages require a demo session and explain the limitation', async ({ page }) => {
	await page.goto('/history');
	await expect(page).toHaveURL(/login\?next/);
	await expect(page.getByText('This is not secure user authentication.')).toBeVisible();
	await page.getByRole('button', { name: /Continue as demo user/ }).click();
	await expect(page).toHaveURL(/history/);
	await expect(page.getByRole('heading', { name: 'My bets' })).toBeVisible();
});
