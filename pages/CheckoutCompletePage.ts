import { Page, expect } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private page: Page) {}

  successMsg = '.complete-header';

  async verifyOrderSuccess() {
    await expect(
      this.page.locator(this.successMsg)
    ).toHaveText('Thank you for your order!');
  }
}