
// // import { test, expect } from '@playwright/test';
// // import PublicationPage from '../pages/Publication.js';

// // test('User should be able to create a new Seminar publication', async ({ page }) => {
// //   const publicationPage = new PublicationPage(page);
  
// //   await publicationPage.goto();
  
// //   // Pass the specific data for this test case
// //   await publicationPage.createPublication({
// //     title: 'Research on AI Automation',
// //     type: 'SEMINAR',
// //     year: '2026',
// //     summary: 'A detailed summary of AI trends.',
// //     filePath: 'test_data/Internship_syllabus.pdf',
// //     date: '2027-09-01'
// //   });

// //   // Assertion stays in the spec file
// //   await expect(page.getByText('Research on AI Automation').first()).toBeVisible();
// // });
// // publication.spec.js
// const { test, expect } = require('@playwright/test');
// // const { PublicationPage } = require('./PublicationPage');
// // const { PublicationPage } = require('../PublicationPage'); // Added an extra dot
// const { PublicationPage } = require('../pages/Publication');
// const path = require('path');

// test('should successfully create and upload a new publication', async ({ page }) => {
//   const publicationPage = new PublicationPage(page);

//   // 1. Authentication
//   await publicationPage.login('sushilphulara@gmail.com', 'Password');

//   // 2. Navigation
//   await publicationPage.navigateToCreatePublication();

//   // 3. Fill Details
//   await publicationPage.titleInput.fill('AI Research 2026');
//   await publicationPage.typeDropdown.selectOption('RESEARCH_PAPER');
//   await publicationPage.yearDropdown.selectOption('2026');
//   await publicationPage.summaryInput.fill('Detailed summary of the automation process.');
//   await publicationPage.orgDropdown.selectOption('98e6e5e312314165b6c1101634842e48');
//   await publicationPage.datePicker.fill('2026-04-27');

//   // 4. File Upload 
//   // Ensure you have a 'sample.pdf' in your project folder
//   await publicationPage.uploadFile(path.join(__dirname, 'sample.pdf'));

//   // 5. Add Rows (as per your original code)
//   await page.getByRole('button', { name: 'Add Author Row' }).click();
//   await page.getByRole('button', { name: 'Add Supervisor Row' }).click();

//   // 6. Finalize
//   await publicationPage.submitForm();

//   // 7. Assertion: Verify we are redirected or see a success toast
//   // Adjust 'Success' to whatever message your app actually shows
//   await expect(page.getByText(/successfully|created/i)).toBeVisible();
// });