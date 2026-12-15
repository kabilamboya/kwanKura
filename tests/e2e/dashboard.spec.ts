import { test, expect } from '@playwright/test';

test('dashboard validates and places a virtual prediction', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Election experience, reimagined.' })).toBeVisible();
	await page.getByRole('button', { name: /Candidate A/ }).click();
	await expect(page.getByText('KES 120.00')).toBeVisible();

	const stake = page.getByLabel('Virtual stake (KES)');
	const placeButton = page.getByRole('button', { name: 'Place virtual prediction' });
	await stake.fill('0');
	await expect(placeButton).toBeDisabled();
	await expect(page.getByRole('alert')).toContainText('between KES 10 and KES 1000');

	await stake.fill('50');
	await expect(placeButton).toBeEnabled();
	await placeButton.click();
	await expect(page.getByRole('status')).toContainText('Virtual prediction placed');
	await page.getByRole('link', { name: 'History' }).click();
	await expect(page.getByText(/Candidate A · KES 50/)).toBeVisible();
	await expect(page.getByText(/Potential return KES 120.00/)).toBeVisible();
});
