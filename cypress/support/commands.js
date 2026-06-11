// Custom command: membaca file CSV via cy.task dan mengembalikan array of objects
Cypress.Commands.add("readCsv", (relativePath) => {
  return cy.task("readCsv", relativePath);
});
