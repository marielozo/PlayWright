import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
});


test('Mouse Hover', async ({ page }) => {
    await page.getByRole('button', { name: 'Mouse Hover' }).hover();

    await page.getByRole('link', { name: 'Top' }).click();

    await expect(page).toHaveURL(/#top/);
});

test('Check y uncheck', async ({ page }) => {
    await page.locator('#checkBoxOption1').check();

    await expect(page.locator('#checkBoxOption1')).toBeChecked();

    await page.locator('#checkBoxOption1').uncheck();

    await page.locator("input[value='radio2']").check();
});

test('listas desplegables', async ({ page }) => {
    await page.locator('#dropdown-class-example').selectOption('option2');

    await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');
});

test('press sequentially', async ({ page }) => {
    await page.getByPlaceholder('Type to Select Countries').pressSequentially('Ind');

    await page.getByText('India', { exact: true }).click();

    await expect(page.locator('#autocomplete')).toHaveValue('India');
});

test('dialogos', async ({ page }) => {
    page.once('dialog', async (dialogo) => {

        expect(dialogo.message()).toContain('Ana');

        await dialogo.accept();   // o dialogo.dismiss() para «Cancelar»

    });

    await page.locator('#name').fill('Ana');

    await page.locator('#alertbtn').click();
});

test('Ventanas y tabs', async ({ page }) => {

       const promesaPestana = page.waitForEvent('popup');     // 1. preparar la espera ANTES del clic

        await page.getByRole('link', { name: 'Open Tab' }).click();   // 2. abrir la pestaña

        const nueva = await promesaPestana;  

                            // 3. obtener la página nueva

        await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();

        await page.waitForTimeout(3000);

        await nueva.close();

       

        //windows

        await page.locator('#checkBoxOption1').check();

        await page.waitForTimeout(3000);

       

        //listener

        const ventana = page.waitForEvent('popup');  

        await page.getByRole('button', { name: 'Open Window' }).click();

        const nueva1 = await ventana;                      // 3. obtener la página nueva

       

        await expect(nueva1).toHaveURL(/qaclickacademy/);

        await expect(nueva1.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();

        await page.waitForTimeout(3000);

        await nueva1.close();                                     // 4. cerrarla y seguir en page

    });
    
    test('hide / show', async ({ page }) => {

        const campo = page.getByPlaceholder('Hide/Show Example');

        await page.getByRole('button', { name: 'Hide' }).click();

        await expect(campo).toBeHidden();

        await page.getByRole('button', { name: 'Show' }).click();

        await expect(campo).toBeVisible();

    });

    test.only('iframe', async ({ page }) => {

        const marco = page.frameLocator('#courses-iframe'); // entrar al iframe

        await marco.getByRole('link', { name: 'Mentorship' }).click(); // los locators se usan igual, desde marco

        await page.waitForTimeout(3000);

        await expect(marco.getByText('BRONZE', { exact: true })).toBeVisible();

    });

    test('tabla', async ({ page }) => {

        const filas = page.locator("table[name='courses'] tr");

        await expect(filas).toHaveCount(11);      

                       // encabezado + 10 cursos

        const fila = filas.filter({ hasText: 'Learn SQL' });

        await expect(fila.locator('td').nth(2)).toHaveText('25');   // tercera columna: Price

    });

    test('Ventanas', async ({ page }) => {

        const promesaPestana = page.waitForEvent('popup');     // 1. preparar la espera ANTES del clic

        await page.getByRole('button', { name: 'Open Window' }).click();   // 2. abrir la pestaña

        const nueva = await promesaPestana;                      // 3. obtener la página nueva

        await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();

        await nueva.close();                                     // 4. cerrarla y seguir en page

    });

