
export class LoginPage {
  constructor(page) {
    this.page = page;
    // Define your locators here
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    this.emailInput = page.getByRole('textbox', { name: 'Email address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitBtn = page.getByRole('button', { name: 'Sign in' });
  }

  async goto() {
    await this.page.goto('https://docmint.treeleaf.ai/');
  }

  async login(email, password) {
    await this.signInLink.first().click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }
}