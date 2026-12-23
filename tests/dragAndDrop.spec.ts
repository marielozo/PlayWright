import { test, expect } from '@playwright/test';

test.describe('Archivos and Drag and Drop', () => {

    test('upload', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/upload');

        await page.locator('#file-upload').setInputFiles('tests/archivos/ejemplo.txt');

        await page.getByRole('button', { name: 'Upload' }).click();

        await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();

        await expect(page.locator('#uploaded-files')).toContainText('ejemplo.txt');

    });

    test.only('download', async ({ page }) => {

        await page.goto('https://the-internet.herokuapp.com/download');

        const enlace = page.locator('#content a').first();

        const nombreEsperado = (await enlace.textContent())?.trim();

        const promesaDescarga = page.waitForEvent('download');     // 1. preparar la espera ANTES del clic / listener

        await enlace.click();                                       // 2. descargar

        const descarga = await promesaDescarga;                     // 3. obtener la descarga

        expect(descarga.suggestedFilename()).toBe(nombreEsperado);

        await descarga.saveAs('descargas/' + descarga.suggestedFilename());

    });

});