import { test, expect } from '@playwright/test';

test('StudentHub dashboard loads successfully', async ({ page }) => {
  // Open the application in the browser
  await page.goto('/');

  // Check that the dashboard heading is visible
  await expect(
    page.getByRole('heading', { name: 'StudentHub' })
  ).toBeVisible();

  // Check that the welcome message is displayed
  await expect(
    page.getByText(/Welcome back!/i)
  ).toBeVisible();
});

test('user can register a new student', async ({ page }) => {
  // Open the StudentHub dashboard
  await page.goto('/');

  // Fill in the student registration form
  await page.getByPlaceholder('Student full name').fill('David Wilson');

  await page.getByPlaceholder('Email address').fill('david@example.com');

  await page.getByRole('combobox').selectOption('Computer Science');

  // Submit the registration form
  await page.getByRole('button', { name: 'Add Student' }).click();

  // Verify that the new student appears in the table
  await expect(page.getByText('David Wilson')).toBeVisible();

  // Verify that the total student count increases to 4
  await expect(page.getByRole('heading', { name: '4' })).toBeVisible();
});

test('user can search for a student', async ({ page }) => {
  // Open the StudentHub dashboard
  await page.goto('/');

  // Search for Mary James
  await page.getByRole('searchbox').fill('Mary');

  // Verify that Mary James appears
  await expect(page.getByText('Mary James')).toBeVisible();

  // Verify that John Doe is filtered out
  await expect(page.getByText('John Doe')).not.toBeVisible();
});

test('user can delete a student', async ({ page }) => {
  // Open the StudentHub dashboard
  await page.goto('/');

  // Delete John Doe
  await page.getByRole('button', { name: 'Delete John Doe' }).click();

  // Verify that John Doe is no longer displayed
  await expect(page.getByText('John Doe')).not.toBeVisible();

  // Verify that the total student count decreases to 2
  await expect(page.getByRole('heading', { name: '2' })).toBeVisible();
});