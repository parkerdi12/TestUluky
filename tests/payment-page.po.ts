import { Page, Locator } from "@playwright/test";

export class PaymentPage {
  private page: Page;
  private emailInput: Locator;
  private nextBtn: Locator;
  private otpInput: Locator;
  private passInput: Locator;
  private loginBtn: Locator;
  private currencyDropdown: Locator;
  private receiveInput: Locator;
  public errorHint: Locator;
  public continueBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('[data-cy="input--email"]');
    this.nextBtn = page.locator('[data-cy="btn--primary"]');
    this.otpInput = page.locator(
      '[data-cy="verification-code--wrapper"] input',
    );
    this.passInput = page.locator('[data-cy="input--password"]');
    this.loginBtn = page.locator('[data-cy="btn--primary"]');
    this.currencyDropdown = page.locator(
      ".el-select.input-select__select.select__width",
    );
    this.receiveInput = page
      .locator(".input-select", { hasText: "К получению" })
      .locator("input");
    this.errorHint = page.locator('[data-cy="hint-message"]');
    this.continueBtn = page.locator('[data-cy="btn--continue"]');
  }

  private currencyOption(code: string): Locator {
    return this.page
      .locator(".el-select-dropdown__item")
      .filter({ hasText: code });
  }

  async login(email: string, otp: string, password: string): Promise<void> {
    await this.page.goto("/auth");
    await this.emailInput.fill(email);
    await this.nextBtn.click();
    await this.otpInput.fill(otp);
    await this.passInput.fill(password);
    await this.loginBtn.click();
    await this.page.waitForURL("**/direction=SEND**");
  }

  async fillPayment(currency: string, amount: string): Promise<void> {
    await this.currencyDropdown.click();
    await this.currencyOption(currency).click();
    await this.receiveInput.fill(amount);
  }
}
