const webTablesPage = require("../pages/WebTablesPage");

describe("Web Tables - Register User (Data Driven dari CSV)", () => {
  let users = [];

  before(() => {
    // Membaca data test dari file CSV
    cy.readCsv("cypress/fixtures/users.csv").then((data) => {
      users = data;
      expect(users.length, "jumlah data user dari CSV").to.be.greaterThan(1);
    });
  });

  beforeEach(() => {
    webTablesPage.visit();
  });

  context("Positive Test Case", () => {
    it("Berhasil registrasi banyak user (bulk insert) dari file CSV dan tampil di table", () => {
      cy.wrap(null).then(() => {
        users.forEach((user) => {
          // 1. Klik tombol Add
          // 2. Isi form Register User dengan data CSV
          // 3. Submit form
          webTablesPage.registerUser(user);

          // 4. Verifikasi modal tertutup (data tersimpan)
          webTablesPage.verifyModalClosed();

          // 5. Verifikasi data user tampil di table
          webTablesPage.verifyUserInTable(user);
        });
      });
    });
  });

  context("Negative Test Case", () => {
    it("Gagal registrasi ketika field Email dikosongkan", () => {
      const invalidUser = {
        firstName: "Invalid",
        lastName: "NoEmail",
        email: "",
        age: "28",
        salary: "5000000",
        department: "IT",
      };

      webTablesPage.clickAddButton();
      webTablesPage.fillRegistrationForm(invalidUser);
      webTablesPage.submitForm();

      // Muncul validasi error pada form (field email invalid, modal tetap terbuka)
      webTablesPage.verifyModalStillOpen();
      webTablesPage.verifyFieldInvalid(webTablesPage.elements.emailInput);

      // Data user tidak tersimpan ke dalam table
      webTablesPage.closeModal();
      webTablesPage.verifyUserNotInTable(invalidUser.firstName);
    });

    it("Gagal registrasi ketika field Age diisi dengan huruf", () => {
      const invalidUser = {
        firstName: "Invalid",
        lastName: "AgeHuruf",
        email: "invalid.age@test.com",
        age: "abc",
        salary: "5000000",
        department: "QA",
      };

      webTablesPage.clickAddButton();
      webTablesPage.fillRegistrationForm(invalidUser);
      webTablesPage.submitForm();

      // Muncul validasi error pada form (field age invalid, modal tetap terbuka)
      webTablesPage.verifyModalStillOpen();
      webTablesPage.verifyFieldInvalid(webTablesPage.elements.ageInput);

      // Data user tidak tersimpan ke dalam table
      webTablesPage.closeModal();
      webTablesPage.verifyUserNotInTable(invalidUser.email);
    });
  });
});
