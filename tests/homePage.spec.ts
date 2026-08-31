import { test, expect } from '@playwright/test';
import { home_page } from '../page_objects/home_page';  

test('Home Page Title is visible', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  const title = await page.getByText(home_page.title);
  console.log("print the title::"+title);
  await expect(title).toBeVisible();
  await page.close();
});

test('Enter The Form Details and Submit', async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator(home_page.fullName).fill('Gajendra');
  await page.locator(home_page.email).fill('gajendra.akash@gmail.com');
  await page.locator(home_page.phome).fill('989898977');
  await page.locator(home_page.addres).fill('Test');
  await page.locator(home_page.radio_male).check();
  const isCheckedRadioButton = await page.locator(home_page.radio_male).isChecked();
  await expect(isCheckedRadioButton).toBeTruthy();
  //await page.locator(home_page.radio_male).uncheck();
  const isUnCheckedRadioButton = await page.locator(home_page.radio_female).isChecked();
  await expect(isUnCheckedRadioButton).toBeFalsy();

  await page.waitForTimeout(4000);


});

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
