
// class PublicationPage {
//   constructor(page) {
//     this.page = page;
//     // Define all locators here for easy maintenance
//     this.newPublicationBtn = page.getByRole('button', { name: 'New Publication' });
//     this.titleInput = page.getByRole('textbox', { name: 'Enter the publication title' });
//     this.typeDropdown = page.getByRole('combobox').first();
//     this.yearDropdown = page.getByRole('combobox').nth(1);
//     this.summaryInput = page.getByRole('textbox', { name: 'Provide a concise summary of' });
//     this.fileInput = page.locator('input[type="file"]');
//     this.dateInput = page.locator('input[type="date"]');
//     this.submitBtn = page.getByRole('button', { name: 'Create Publication' });
//   }

//   async goto() {
//     await this.page.goto('/publications');
//   }

//   /**
//    * Main logic function for creating a publication
//    * @param {Object} data - Contains title, type, year, summary, and filePath
//    */
//   async createPublication(data) {
//     // Navigation logic (Keep your specific navigation flow)
//     await this.page.getByText('ExplorePersonalSsushil_1Individual').click();
//     await this.page.getByRole('button', { name: 'Personal' }).click();
//     await this.page.getByRole('button', { name: '!ins_titution@ name1 Editor' }).click();
    
//     // Feature Logic
//     await this.newPublicationBtn.click();
//     await this.titleInput.fill(data.title);
//     await this.typeDropdown.selectOption(data.type || 'SEMINAR');
//     await this.yearDropdown.selectOption(data.year || '2026');
//     await this.summaryInput.fill(data.summary);
    
//     // Handle File Upload
//     if (data.filePath) {
//       await this.fileInput.setInputFiles(data.filePath);
//     }

//     // Handle Date
//     await this.dateInput.fill(data.date || '2027-08-23');
    
//     await this.submitBtn.click();
    
//     // Verify the publication was created by checking for the text
//     await this.page.getByText(data.title).first().waitFor();
//   }
// }

// export default PublicationPage;

class PublicationPage {
  constructor(page) {
    this.page = page; // Ensure this is here
    this.newPublicationButton = page.getByRole('button', { name: 'New Publication' });

    // Form Fields
    this.titleInput = page.getByRole('textbox', { name: 'Enter the publication title' });
    this.typeDropdown = page.getByRole('combobox').first();
    this.yearDropdown = page.getByRole('combobox').nth(1);
    this.summaryInput = page.getByRole('textbox', { name: 'Provide a concise summary of' });
    this.orgDropdown = page.getByRole('combobox').nth(2);
    this.datePicker = page.locator('input[type="date"]');

    // File Upload
    this.fileInput = page.locator('input[type="file"]');
  } // <--- THIS CLOSING BRACE ENDS THE CONSTRUCTOR

  // This method must be OUTSIDE the constructor
  async uploadPDF(filePath) {
    await this.fileInput.setInputFiles(filePath);
  }

  // If you want a submit method, add it here too
  async submitForm() {
    await this.page.getByRole('button', { name: /Save|Submit|Create/i }).click();
  }
}

module.exports = { PublicationPage };