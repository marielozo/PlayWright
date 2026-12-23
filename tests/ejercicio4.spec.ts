import { test, expect } from '@playwright/test';

test.describe('ejercicio 4', () => {

    test('upload', async ({ page }) => {
        await page.goto('https://demoqa.com/upload-download');
        await page.locator('#uploadFile').setInputFiles('tests/archivos/ejemplo.txt');
        await expect(page.locator('#uploadedFilePath')).toContainText('ejemplo.txt');
    });

    test('download', async ({ page }) => {
        await page.goto('https://demoqa.com/upload-download');
        const listenerDescarga = page.waitForEvent('download');
        await page.getByRole('button', { name: 'Download' }).click();
        const descarga = await listenerDescarga;
        await descarga.saveAs('descargas/' + descarga.suggestedFilename());
        expect(descarga.suggestedFilename()).toBe('sampleFile.jpeg');
    });

    test('drag and drop', async ({ page }) => {
        await page.goto('https://demoqa.com/droppable');
        await expect(page.locator('#simpleDropContainer #draggable')).toHaveClass(/ui-draggable/);
        await expect(page.locator('#simpleDropContainer #droppable')).toHaveClass(/ui-droppable/);
        await page.locator('#draggable').dragTo(page.locator('#simpleDropContainer #droppable'));
        await expect(page.locator('#simpleDropContainer #droppable p')).toHaveText('Dropped!');
    });

    test('red', async ({ page }) => {
        const listenerRespuesta = page.waitForResponse('https://demoqa.com/BookStore/v1/Books');
        await page.goto('https://demoqa.com/books');
        const respuesta = await listenerRespuesta;
        expect(respuesta.status()).toBe(200);
        await expect(page.getByText('Git Pocket Guide')).toBeVisible();

    });
});