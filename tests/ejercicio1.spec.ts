import { test, expect } from '@playwright/test';

test.describe('ejercicio 1', () => {
    test('dynamic controls', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
        await page.getByRole('button', { name: 'Remove' }).click();
        await expect(page.getByText("It's gone!")).toBeVisible();
        await expect(page.locator('#checkbox')).not.toBeVisible();
        await page.getByRole('button', { name: 'Add' }).click();
        await expect(page.getByText("It's back!")).toBeVisible();
        await page.locator('#checkbox').check();
        await expect(page.locator('#checkbox')).toBeChecked();
        await page.getByRole('button', { name: 'Enable' }).click();
        await page.locator('#input-example > input').fill('this field is enabled');
        await expect(page.getByText("It's enabled!")).toBeVisible();
    });

    test('dynamic loading', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');
        await page.getByRole('button', { name: 'Start' }).click();
        await expect(page.getByText('Hello World!')).toBeVisible({ timeout: 10000 });
    });

    test('entry_ad', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/entry_ad');
        await page.locator('//p[text()="Close"]').click();
        await page.getByRole('link', { name: 'click here' }).click();
    });

    test('inifinte scroll', async ({ page }) => {
        await page.goto('https://the-internet.herokuapp.com/infinite_scroll');
        let paragraphs = await page.locator('.jscroll-added').count();
        while (paragraphs < 4) {
            await page.mouse.wheel(300, 500);
            paragraphs = await page.locator('.jscroll-added').count();
        }
        expect(paragraphs).toEqual(4);
    });
});