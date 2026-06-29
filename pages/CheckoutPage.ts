import { Page } from '@playwright/test';

export class CheckoutPage {
// 
// 
// 

  constructor(private page: Page) {}

  firstName = '#first-name';
  lastName = '#last-name';
  postalCode = '#postal-code';
  continueBtn = '#continue';
  finishBtn = '#finish';

  async enterCheckoutInfo(
    firstName: string,
    lastName: string,
    zipCode: string
  ) {
    await this.page.fill(this.firstName, firstName);
    await this.page.fill(this.lastName, lastName);
    await this.page.fill(this.postalCode, zipCode);

    await this.page.click(this.continueBtn);
  }

  async finishCheckout() {
    await this.page.click(this.finishBtn);
  }
}