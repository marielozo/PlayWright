import { test, expect } from '@playwright/test';

test.describe('ejercicio locators', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('login con placeholder', async ({ page }) => {
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
        await page.getByRole('button', { name: 'Add to cart' }).first().click();
        await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
        const nombreProducto = await page.getByText('Sauce Labs Backpack').textContent();
        console.log(nombreProducto);
        await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack');

    });

    test('login con role', async ({ page }) => {
        await page.getByRole('textbox', { name: 'username' }).fill('standard_user');
        await page.getByRole('textbox', { name: 'password' }).fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
        await page.getByRole('button', { name: 'Add to cart' }).first().click();
        await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
        const nombreProducto = await page.getByText('Sauce Labs Backpack').textContent();
        console.log(nombreProducto);
        await expect(page.getByText('Sauce Labs Backpack')).toHaveText('Sauce Labs Backpack');

    });
});