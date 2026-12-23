import { test, expect } from '@playwright/test';

test.describe('Navegacion con urls', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('/inventory.html');
    });

    test('navegacion', async ({ page }) => {
        await page.goto('/cart.html');
        await expect(page).toHaveTitle('Swag Labs');
        await page.goto('/checkout-step-one.html');
        await expect(page).toHaveTitle('Swag Labs');
        await page.goBack();
        await expect(page).toHaveURL('/cart.html');
        await expect(page).toHaveTitle('Swag Labs');
        await page.goBack();
        await expect(page).toHaveURL('/inventory.html');
        await expect(page).toHaveTitle('Swag Labs');
        await page.goForward();
        await page.reload();
        await expect(page).toHaveURL('/cart.html');
        await expect(page).toHaveTitle('Swag Labs');
    });
});