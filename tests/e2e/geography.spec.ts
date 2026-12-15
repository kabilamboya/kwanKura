import { expect, test } from '@playwright/test';

test('geography explorer filters by county, constituency, and ward', async ({ page }) => {
  await page.goto('/elections');
  await expect(page.getByRole('heading', { name: 'Explore a contest by location' })).toBeVisible();

  const county = page.getByLabel('County', { exact: true });
  await expect(county.locator('option')).toHaveCount(47);
  await county.selectOption('047');

  const constituency = page.getByLabel('Constituency', { exact: true });
  await expect(constituency.locator('option')).toHaveCount(18);
  await constituency.selectOption({ label: 'Westlands' });

  const ward = page.getByLabel('Ward', { exact: true });
  await expect(ward.locator('option')).toHaveCount(6);
  await ward.selectOption({ label: 'Kitisuru' });
  await expect(page.locator('.geography-summary dd').nth(3)).toHaveText('Kitisuru');

  await expect(page.getByLabel('Polling station')).toBeDisabled();
  await expect(page.getByText(/2027 polling-place assignments have not been loaded/)).toBeHidden();
  await page.getByRole('button', { name: 'Preview contest' }).click();
  await expect(page.getByRole('status')).toContainText('Contest area ready to explore');
  await expect(page.getByText(/1450 wards/)).toBeVisible();
});
