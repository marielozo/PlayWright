import { test, expect } from '@playwright/test';
test.describe('Recorrido por automationpractice', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  });

test('dropdown', async ({ page }) => {
  await page.selectOption('#dropdown-class-example', 'option2');
        await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');
        await page.waitForTimeout(3000);
});

  test('Opciones Checkbox', async ({ page }) => {
    const checkbox1 = page.locator('#checkBoxOption1');
    await checkbox1.check();
        await expect(checkbox1).toBeChecked();
        await page.waitForTimeout(3000);
  });
  test('radio button', async ({ page }) => {
    const radio2 = page.locator('//*[@id="radio-btn-example"]/fieldset/label[2]');
    await radio2.locator('input').check();
    await expect(radio2.locator('input')).toBeChecked();
    await page.waitForTimeout(3000);
  });

  test('autocompletar', async ({ page }) => {
    const autocompletarfrase = page.getByPlaceholder('Type to Select Countries');
    await autocompletarfrase.pressSequentially('Dom');
    await page.getByText('Dominican Republic').click();
    await expect(page.locator('#autocomplete')).toHaveValue('Dominican Republic');
    await page.waitForTimeout(3000); // Wait for 3 seconds to ensure the autocomplete selection is visible   
  });

  test('show and hide', async ({ page }) => {
    const showHideInput = page.locator('//input[@name="show-hide"]');
    const hideButton = page.locator('#hide-textbox');
    const showButton = page.locator('#show-textbox');

    await expect(showHideInput).toBeVisible();
    await hideButton.click();
    await expect(showHideInput).toBeHidden();
    await showButton.click();
    await expect(showHideInput).toBeVisible();
    await page.waitForTimeout(3000);
  });
  test('mouse hover', async ({ page }) => {
    const mouseHoverElement = page.locator('#mousehover');
    await mouseHoverElement.hover();
    await expect(page.locator('.mouse-hover-content')).toBeVisible();
    await page.locator('.mouse-hover-content a:has-text("Top")').click();
    await expect(page.url()).toContain('/#top');
    await page.waitForTimeout(3000);
  });
  test('Alertas', async ({ page }) => {
    const alertabox=page.locator("[name='enter-name']");
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Lorenzo');
      await dialog.accept();
    });
    await alertabox.fill('Lorenzo');
    await page.locator('#alertbtn').click();
    await page.waitForTimeout(3000);
  });   
  test('abrir pestana', async ({ page }) => {
    const promesaPestana = page.waitForEvent('popup'); // preparar la espera ANTES del clic
    await page.getByRole('link', { name: 'Open Tab' }).click(); // abrir la pestaña
    const nueva = await promesaPestana; // obtener la página nueva
    await expect(nueva.getByRole('link', { name: 'cloudflare.com' })).toBeVisible();
    await page.waitForTimeout(3000);
    await nueva.close();
  });   
  test('tabla e iframe', async ({ page }) => {
    const filas = page.locator("table[name='courses'] tr");
            await expect(filas).toHaveCount(11);
            // encabezado + 10 cursos
            const fila = filas.filter({ hasText: 'Learn SQL' });
            await expect(fila.locator('td').nth(2)).toHaveText('25');   // tercera columna: Price

// identificar texto dentro del Iframe
    const marco = page.frameLocator('#courses-iframe'); // entrar al iframe
    await marco.getByRole('link', { name: 'Mentorship' }).click(); // los locators se usan igual, desde marco
    await page.waitForTimeout(3000);
    await expect(marco.getByText('PLATINUM', { exact: true })).toBeVisible();
  });   
})