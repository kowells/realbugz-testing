import { Page, Locator } from '@playwright/test';

export class TaskFormPage {
  readonly page: Page;

  readonly fullName: Locator;
  readonly email: Locator;
  readonly contact: Locator;
  readonly dob: Locator;
  readonly passport: Locator;
  readonly terms: Locator;
  readonly submitBtn: Locator;
  readonly resetBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    this.fullName = page.locator('#fullName');
    this.email = page.locator('#email');
    this.contact = page.locator('#contactNumber');
    this.dob = page.locator('#dob');
    this.passport = page.locator('#passport');
    this.terms = page.locator('#terms');
    this.submitBtn = page.locator('button[type="submit"]');
    this.resetBtn = page.locator('button[type="reset"]');
  }

  async goto() {
    await this.page.goto('/en/task-form');
  }

  async fillBasicForm(data: {
    fullName?: string;
    email?: string;
    contact?: string;
    dob?: string;
  }) {
    if (data.fullName) await this.fullName.fill(data.fullName);
    if (data.email) await this.email.fill(data.email);
    if (data.contact) await this.contact.fill(data.contact);
    if (data.dob) await this.dob.fill(data.dob);
  }

  async uploadPassport(filePath: string) {
    await this.passport.setInputFiles(filePath);
  }

  async agreeTerms() {
    await this.terms.check();
  }

  async submit() {
    await this.submitBtn.click();
  }

  async reset() {
    await this.resetBtn.click();
  }
}