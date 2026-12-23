import { test } from '@playwright/test';

 

test.describe('Orden de los hooks', () => {

  test.afterAll(() => console.log('afterAll'));

  test('test A', () => console.log('test A'));

  test.beforeEach(() => console.log('beforeEach'));

  test.afterEach(() => console.log('afterEach'));

  test('test B', () => console.log('test B'));

  test.beforeAll(() => console.log('beforeAll'));

});