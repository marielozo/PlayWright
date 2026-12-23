import { test, expect } from '@playwright/test';

test.describe('ejercicio 2', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    });

    test('formulario', async ({ page }) => {
        const dropdown = await page.getByRole('combobox');
        dropdown.selectOption('option2');
        await expect(dropdown).toHaveValue('option2');
        const checkbox = await page.locator('#checkBoxOption1');
        await checkbox.check();
        await expect(checkbox).toBeChecked();
        const radioButton = await page.locator('//input[@value="radio2"]');
        radioButton.check();
        await expect(radioButton).toBeChecked();
    });

    test('autocompletar', async ({ page }) => {
        const inputAutocompletar = await page.getByPlaceholder('Type to Select Countries');
        await inputAutocompletar.pressSequentially('Ind');
        await page.getByText('India', { exact: true }).click();
        await expect(inputAutocompletar).toHaveValue('India');
    });

    test('Hide & Show', async ({ page }) => {
        await page.getByRole('button', { name: 'Hide' }).click();
        const input = page.getByPlaceholder('Hide/Show Example');
        await expect(input).toBeHidden();
        await page.getByRole('button', { name: 'Show' }).click();
        await expect(input).toBeVisible()
    });

    test('Hover', async ({ page }) => {
        await page.getByRole('button', { name: 'Mouse Hover' }).hover();
        await page.getByRole('link', { name: 'Top' }).click();
        await expect(page).toHaveURL('https://rahulshettyacademy.com/AutomationPractice/#top');
    });

    test('Alert', async ({ page }) => {
        const message = "Marielos";
        page.once('dialog', async (dialogo) => {
            expect(dialogo.message()).toContain(message);
            await dialogo.accept();
        });
        await page.getByPlaceholder('Enter Your Name').fill(message);
        await page.getByRole('button', { name: 'Alert' }).click();
    });

    test('Open tab', async ({ page }) => {
        const listenerPestana = page.waitForEvent('popup');
        await page.getByRole('link', { name: 'Open Tab' }).click();
        const nuevaPestana = await listenerPestana;
        await expect(nuevaPestana).toHaveURL('https://www.qaclickacademy.com/');
        await nuevaPestana.close();
    });

    test('table e iframe', async ({ page }) => {
        const filas = await page.locator('#product tr');
        const fila = filas.filter({ hasText: 'Learn SQL' });
        await expect(fila.locator('td').nth(2)).toHaveText('25');

        const iframe = page.frameLocator('#courses-iframe');
        await expect(iframe.locator('body')).toContainText('why we are Leaders in market?!');
    });

    test('drag and drop', async({page}) => {
        await page.goto('https://jqueryui.com/droppable/');
        const iframe = page.frameLocator('.demo-frame');
        await iframe.locator('#draggable').dragTo(iframe.locator('#droppable'));
        await expect(iframe.locator('#droppable p')).toHaveText('Dropped!');
        await page.waitForTimeout(3000);
    });

    test('dragAndDrop_2', async ({ page }) => {

        await page.goto('https://jqueryui.com/droppable/');

        const marco = page.frameLocator('.demo-frame');                    // entrar al iframe

        await marco.locator('#draggable').dragTo(marco.locator('#droppable'));

        await expect(marco.locator('#droppable')).toContainText('Dropped!');

    });

    test('dragAndDrop_3', async ({ page }) => {

       

        await page.goto('https://jqueryui.com/droppable/');

        const marco = page.frameLocator('.demo-frame');

        await marco.locator('#draggable').hover();     // ponerse encima del elemento

        await page.mouse.down();                       // presionar el botón

        await marco.locator('#droppable').hover();     // moverse al destino

        await page.mouse.up();                         // soltar

        await expect(marco.locator('#droppable')).toContainText('Dropped!');

    });

       test('status validation', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera
        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API
        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta
        expect(respuesta.status()).toBe(200);
        await expect(page.getByText('Strawberry')).toBeVisible();


    });

    test.only('status and response validation', async ({ page }) => {

        const promesaRespuesta = page.waitForResponse('**/api/v1/fruits');   // 1. preparar la espera

        await page.goto('https://demo.playwright.dev/api-mocking');            // 2. la página llama a la API

        const respuesta = await promesaRespuesta;                              // 3. obtener la respuesta

        expect(respuesta.ok()).toBeTruthy();          // código entre 200 y 299

        const frutas = await respuesta.json();        // los datos que envió la API

        expect(frutas.length).toBeGreaterThan(0);

        console.log(frutas[0].name);

    });
});