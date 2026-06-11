class ResizablePage {
  // ===== Locators =====
  elements = {
    resizableBox: () => cy.get("#resizable"),
    resizeHandle: () => cy.get("#resizable .react-resizable-handle"),
  };

  // ===== Actions =====
  visit() {
    cy.visit("/resizable");
  }

  /**
   * Resize element ke ukuran target (px) dengan men-drag handle
   * di pojok kanan bawah element.
   */
  resizeTo(targetWidth, targetHeight) {
    this.elements.resizableBox().then(($box) => {
      const currentWidth = $box.width();
      const currentHeight = $box.height();
      const deltaX = targetWidth - currentWidth;
      const deltaY = targetHeight - currentHeight;

      this.elements.resizeHandle().then(($handle) => {
        const rect = $handle[0].getBoundingClientRect();
        const startX = rect.x + rect.width / 2;
        const startY = rect.y + rect.height / 2;

        this.elements
          .resizeHandle()
          .trigger("mousedown", { which: 1, button: 0, clientX: startX, clientY: startY })
          .trigger("mousemove", {
            clientX: startX + deltaX,
            clientY: startY + deltaY,
            force: true,
          })
          .trigger("mouseup", { force: true });
      });
    });
  }

  // ===== Assertions =====
  verifySize(expectedWidth, expectedHeight) {
    this.elements.resizableBox().should(($box) => {
      expect($box.width(), "lebar element").to.be.closeTo(expectedWidth, 5);
      expect($box.height(), "tinggi element").to.be.closeTo(expectedHeight, 5);
    });
  }
}

module.exports = new ResizablePage();
