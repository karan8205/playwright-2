import { Page, expect } from '@playwright/test';

export class InventoryPage {

  
  
  constructor(private page: Page) {}

  backpackPrice =
    'xpath=//div[text()="Sauce Labs Backpack"]/ancestor::div[@class="inventory_item"]//div[@class="inventory_item_price"]';

  addToCartBtn =
    'xpath=//div[text()="Sauce Labs Backpack"]/ancestor::div[@class="inventory_item"]//button';

  removeBtn =
    'xpath=//div[text()="Sauce Labs Backpack"]/ancestor::div[@class="inventory_item"]//button[text()="Remove"]';

  cartIcon = '.shopping_cart_link';

  async addBackpackToCart() {
    await this.page.click(this.addToCartBtn);
  }

  async getProductPrice() {
    return await this.page.locator(this.backpackPrice).textContent();
  }

  async verifyRemoveButton() {
    await expect(this.page.locator(this.removeBtn)).toBeVisible();
  }

  async goToCart() {
    await this.page.click(this.cartIcon);
  }
}