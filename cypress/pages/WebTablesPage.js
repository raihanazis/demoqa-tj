class WebTablesPage {
  // ===== Locators =====
  elements = {
    addButton: () => cy.get("#addNewRecordButton"),
    registrationModal: () => cy.get(".modal-content"),
    firstNameInput: () => cy.get("#firstName"),
    lastNameInput: () => cy.get("#lastName"),
    emailInput: () => cy.get("#userEmail"),
    ageInput: () => cy.get("#age"),
    salaryInput: () => cy.get("#salary"),
    departmentInput: () => cy.get("#department"),
    submitButton: () => cy.get("#submit"),
    closeModalButton: () => cy.get(".modal-header .btn-close"),
    searchBox: () => cy.get("#searchBox"),
    tableRows: () => cy.get(".web-tables-wrapper tbody tr"),
  };

  // ===== Actions =====
  visit() {
    cy.visit("/webtables");
  }

  clickAddButton() {
    this.elements.addButton().should("be.visible").click();
    this.elements.registrationModal().should("be.visible");
  }

  fillRegistrationForm(user) {
    if (user.firstName) this.elements.firstNameInput().clear().type(user.firstName);
    else this.elements.firstNameInput().clear();

    if (user.lastName) this.elements.lastNameInput().clear().type(user.lastName);
    else this.elements.lastNameInput().clear();

    if (user.email) this.elements.emailInput().clear().type(user.email);
    else this.elements.emailInput().clear();

    if (user.age) this.elements.ageInput().clear().type(user.age);
    else this.elements.ageInput().clear();

    if (user.salary) this.elements.salaryInput().clear().type(user.salary);
    else this.elements.salaryInput().clear();

    if (user.department) this.elements.departmentInput().clear().type(user.department);
    else this.elements.departmentInput().clear();
  }

  submitForm() {
    this.elements.submitButton().click();
  }

  closeModal() {
    this.elements.closeModalButton().click({ force: true });
    this.elements.registrationModal().should("not.exist");
  }

  searchUser(keyword) {
    this.elements.searchBox().clear().type(keyword);
  }

  registerUser(user) {
    this.clickAddButton();
    this.fillRegistrationForm(user);
    this.submitForm();
  }

  // ===== Assertions =====
  verifyModalClosed() {
    this.elements.registrationModal().should("not.exist");
  }

  verifyModalStillOpen() {
    this.elements.registrationModal().should("be.visible");
  }

  verifyUserInTable(user) {
    this.searchUser(user.email);
    this.elements
      .tableRows()
      .first()
      .within(() => {
        cy.contains("td", user.firstName).should("be.visible");
        cy.contains("td", user.lastName).should("be.visible");
        cy.contains("td", user.email).should("be.visible");
        cy.contains("td", user.age).should("be.visible");
        cy.contains("td", user.salary).should("be.visible");
        cy.contains("td", user.department).should("be.visible");
      });
    this.elements.searchBox().clear();
  }

  verifyUserNotInTable(keyword) {
    this.searchUser(keyword);
    // DOM baru: saat pencarian tidak menemukan data, <tbody> tidak punya <tr> sama sekali
    this.elements.tableRows().should("not.exist");
    this.elements.searchBox().clear();
  }

  verifyFieldInvalid(fieldElement) {
    // Field yang gagal validasi pada demoqa mendapat class "field-error"
    // dan/atau status :invalid (HTML5 validation)
    fieldElement().should(($el) => {
      const isInvalid =
        $el.hasClass("field-error") || !$el[0].checkValidity();
      expect(isInvalid, "field harus dalam keadaan invalid").to.be.true;
    });
  }
}

module.exports = new WebTablesPage();
