import { test, expect } from '@playwright/test';

test('auto generated test 1', async ({ page }) => {
  await page.goto('https://tutorialsninja.com/demo/');
  await page.getByText('iPhone', { exact: true }).click();
  await page.locator("//button[@class='btn btn-default']//i[@class='fa fa-heart']");
  await page.getByRole('link', { name: 'Apple Cinema 30"' }).first().click();
  await page.getByRole('checkbox', { name: 'Checkbox 4 (+$48.00)' }).check();
  await page.getByLabel('Select').selectOption('4');
  await page.getByRole('textbox', { name: '* Textarea' }).click();
  await page.getByRole('textbox', { name: '* Textarea' }).fill('test text');
  await page.getByRole('textbox', { name: '* Date', exact: true }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(3).click();
  await page.getByRole('columnheader', { name: '›' }).click();
  await page.getByRole('columnheader', { name: '›' }).click();
  await page.getByRole('columnheader', { name: '›' }).click();
  await page.getByRole('cell', { name: '19' }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(5).click({
    clickCount: 4
  });
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(5).click({
    clickCount: 3
  });
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
  await page.getByRole('textbox', { name: 'Qty' }).click();
  await page.getByRole('textbox', { name: 'Qty' }).fill('1');
  await page.getByRole('button', { name: 'Add to Cart', exact: true }).click();
});

