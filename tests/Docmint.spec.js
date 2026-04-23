
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; // Import your class

test.describe('My First Test For Doctmin', () => {

  test('should not login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate
    await loginPage.goto();

    // Step 2: Perform Login
    await loginPage.login('sushil+wrong@gmail.com', 'WrongPassword');
    await page.pause(); // Pause to see the result .
  })
  

  test('should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate
    await loginPage.goto();

    // Step 2: Perform Login
    await loginPage.login('sushilphulara@gmail.com', 'Password');
    await page.pause(); // Pause to see the result of login

    // Step 3: Assertion (Keep assertions in the test file, not the POM)
    await page.getByText('My Dashboard').click();
    await page.getByRole('heading', { name: 'Explore' }).click()
    
  });
  

});

