import { test, expect } from '@playwright/test';

test.describe('ejercicio locators', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.getByRole('textbox', { name: 'username' }).fill('standard_user');
        await page.getByRole('textbox', { name: 'password' }).fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
    });


    test('ejercicio 3 sin usar .first()', async ({ page }) => {

        const producto = 'Sauce Labs Backpack';
        await page.locator('.inventory_item').filter({ hasText: producto }).getByRole('button', { name: 'Add to cart' }).click();
        await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
        const nombreProducto = await page.getByText(producto).textContent();
        console.log(nombreProducto);
        await expect(page.getByText(producto)).toHaveText(nombreProducto ?? 'Sauce Labs Backpack');
    });

      test.only('ejercicio 3 sin usar .first() usando xpath', async ({ page }) => {

        const producto = 'Sauce Labs Backpack';
        //await page.locator('.inventory_item').filter({ hasText: producto }).getByRole('button', { name: 'Add to cart' }).click();
        await page.locator(`//div[text()="${producto}"]/ancestor::div[@class="inventory_item_label"]/following-sibling::div[@class="pricebar"]/button[text()="Add to cart"]`).click();
        await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
        const nombreProducto = await page.getByText(producto).textContent();
        console.log(nombreProducto);
        await expect(page.getByText(producto)).toHaveText(nombreProducto ?? 'Sauce Labs Backpack');
    });
});