import "./commands";
import "cypress-real-events";

// demoqa.com sering melempar error dari script iklan pihak ketiga.
// Abaikan uncaught exception dari aplikasi agar test tidak gagal karena iklan.
Cypress.on("uncaught:exception", () => false);

// Blokir request iklan agar halaman lebih cepat & stabil
beforeEach(() => {
  cy.intercept("GET", "https://pagead2.googlesyndication.com/**", { statusCode: 204, body: "" });
  cy.intercept("GET", "https://googleads.g.doubleclick.net/**", { statusCode: 204, body: "" });
});
