import { test, expect } from '@playwright/test';

test('Student ERP homepage displays the three portals', async ({ page }) => {
  await page.goto(
    'https://student-erp-system-campus.spiritedchasm.chatgpt.site/'
  );

  await expect(
    page.getByRole('heading', { name: 'Student Portal' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'Faculty Portal' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'Administration Portal' })
  ).toBeVisible();
});

test('Faculty registration form opens', async ({ page }) => {
  await page.goto(
    'https://student-erp-system-campus.spiritedchasm.chatgpt.site/faculty/signup'
  );

  await expect(
    page.getByRole('heading', { name: 'Create a faculty account' })
  ).toBeVisible();

  await expect(page.getByLabel('Phone number')).toBeVisible();
  await expect(page.getByLabel('Qualification')).toBeVisible();
});