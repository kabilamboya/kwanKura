import { expect, test } from '@playwright/test';

async function startDemoSession(page: import('@playwright/test').Page) {
	await page.goto('/login');
	await page.getByRole('button', { name: /Continue as demo user/ }).click();
	await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();
}

test('dashboard places a validated one-pick ticket and records history', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Build your ticket.' })).toBeVisible();
	await page.getByRole('button', { name: /WILLIAM RUTO/ }).click();
	await expect(page.getByText('KES 120.00')).toBeVisible();

	const stake = page.getByLabel(/Virtual stake/);
	const placeButton = page.getByRole('button', { name: 'Place virtual ticket' });
	await stake.fill('0');
	await expect(placeButton).toBeDisabled();
	await expect(page.getByRole('alert')).toContainText('between KES 10 and KES 1000');

	await stake.fill('50');
	await expect(placeButton).toBeEnabled();
	await placeButton.click();
	await expect(page.getByRole('status')).toContainText('ticket placed with 1 pick');
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByText(/WILLIAM RUTO @ 2.40/)).toBeVisible();
	await expect(page.getByText(/Potential return KES 120.00/)).toBeVisible();
});

test('one pick per category is enforced and multiple picks are combined automatically', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /Candidate D/ }).click();
	await page.getByRole('button', { name: /Candidate E/ }).click();
	await expect(page.getByRole('status')).toContainText('One pick per category');
	await expect(page.locator('.ticket-picks').getByText('Candidate D', { exact: true })).toHaveCount(0);
	await expect(page.locator('.ticket-picks').getByText('Candidate E', { exact: true })).toBeVisible();

	await page.getByRole('button', { name: /WILLIAM RUTO/ }).click();
	await expect(page.getByText('4.32', { exact: true })).toBeVisible();
	await page.getByRole('button', { name: 'Place virtual ticket' }).click();
	await expect(page.getByRole('status')).toContainText('ticket placed with 2 picks');
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByText(/2 picks/)).toBeVisible();
	await expect(page.getByText(/Odds 4.32/)).toBeVisible();
});

test('presidential candidates are listed and every demo market remains open', async ({ page }) => {
	await page.goto('/');
	for (const name of ['WILLIAM RUTO', 'WATENYA SIFUNA', 'MOHAMED DIDA', 'KALONZO MUSYOKA', 'RIGATHI GACHAGUA']) {
		await expect(page.getByRole('button', { name: new RegExp(name) })).toBeVisible();
	}
	await expect(page.getByText('Suspended')).toHaveCount(0);
	await expect(page.getByText('Illustrative candidate examples and simulated odds')).toBeVisible();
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
	await page.getByRole('button', { name: /WILLIAM RUTO/ }).click();
	await page.getByRole('button', { name: 'Save ticket' }).click();
	await expect(page.getByRole('status')).toContainText('Ticket saved');
	await expect(page.getByText('KES 2500.00')).toBeVisible();
	await startDemoSession(page);
	await page.getByRole('link', { name: 'My bets' }).click();
	await expect(page.getByRole('heading', { name: 'Saved tickets' })).toBeVisible();
	await expect(page.getByText(/WILLIAM RUTO @ 2.40/)).toBeVisible();
});

test('candidate submission collects only the requested four fields', async ({ page }) => {
	await page.goto('/candidate-submission');
	await page.getByLabel('Name', { exact: true }).fill('Example Candidate');
	await page.getByLabel('Gender', { exact: true }).selectOption('Woman');
	await page.getByLabel('Email address').fill('candidate@example.test');
	await page.getByLabel('Position', { exact: true }).selectOption('Governor');
	await page.getByRole('button', { name: 'Submit candidate details' }).click();
	await expect(page.getByRole('status')).toContainText('submitted successfully');
	const submission = await page.evaluate(() => JSON.parse(localStorage.getItem('kwankura-candidate-submissions-v1') ?? '[]')[0]);
	expect(Object.keys(submission).sort()).toEqual(['emailAddress', 'gender', 'name', 'position']);
	expect(submission).toEqual({ name: 'Example Candidate', gender: 'Woman', emailAddress: 'candidate@example.test', position: 'Governor' });
});

test('account pages require a demo session and explain the limitation', async ({ page }) => {
	await page.goto('/history');
	await expect(page).toHaveURL(/login\?next/);
	await expect(page.getByText('This is not secure user authentication.')).toBeVisible();
	await page.getByRole('button', { name: /Continue as demo user/ }).click();
	await expect(page).toHaveURL(/history/);
	await expect(page.getByRole('heading', { name: 'My bets' })).toBeVisible();
});
