
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; // Import your class

test.describe('My First Test For Doctmin', () => {

  test('Invalid  login ', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate
    await loginPage.goto();

    // Step 2: Perform Invalid Login
    await loginPage.login('sushil+wrong@gmail.com', 'WrongPassword');
    await page.pause(); // Pause to see the result .
  })
  

  test('should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Step 1: Navigate
    await loginPage.goto();

    // Step 2: Perform Login
    await loginPage.login('sushilphulara@gmail.com', 'Password');
   
    await page.getByText('My Dashboard').click();
    await page.getByRole('heading', { name: 'Explore' }).click()

  });
});

// tests/Publication.spec.js
// const { test } = require('@playwright/test');
// const { PublicationPage } = require('../pages/Publication');
// const { LoginPage } = require('../pages/LoginPage'); // Import LoginPage

// test('test', async ({ page }) => {
//   const loginPage = new LoginPage(page);
//   const publicationPage = new PublicationPage(page);

//   // Use the loginPage for authentication
//   await loginPage.login('sushilphulara@gmail.com', 'Password'); 

//   // Then use publicationPage for the rest
//   await publicationPage.navigateToCreatePublication();
// });