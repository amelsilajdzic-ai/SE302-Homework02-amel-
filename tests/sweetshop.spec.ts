import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

test.describe('Sweet Shop Automation Suite', () => {
  test('Verify Valid Admin Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin@sweetshop.com', 'Password123');
    await expect(page).toHaveURL(/.*dashboard|.*index/); 
  });

  test('Verify Login with Invalid Password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin@sweetshop.com', 'WrongPass!');
    await expect(page.locator('text=Please check your details')).toBeVisible();
  });

  test('Add Single Item to Cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.addFirstItem();
    await cartPage.goToBasket();
    const basketItem = page.locator('.list-group-item');
    await expect(basketItem).toHaveCount(1); 
  });

  test('Verify Navigation Menu Functionality', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    await page.click('text=Sweets');
    await expect(page).toHaveURL(/.*sweets/);
  });

  test('Verify Product Images Load', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    const firstImage = page.locator('.card-img-top').first();
    await expect(firstImage).toBeVisible();
  });
});
