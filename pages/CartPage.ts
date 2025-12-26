import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly addToBasketBtn: Locator;
  readonly basketLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToBasketBtn = page.locator('.col-md-3 >> nth=0 >> text=Add to Basket');
    this.basketLink = page.locator('a[href="/basket"]');
  }

  async addFirstItem() {
    await this.page.goto('https://sweetshop.netlify.app/sweets');
    await this.addToBasketBtn.click();
  }

  async goToBasket() {
    await this.basketLink.click();
  }
}
