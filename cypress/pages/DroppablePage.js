class DroppablePage {
  // ===== Locators =====
  elements = {
    draggable: () => cy.get("#simpleDropContainer #draggable"),
    droppable: () => cy.get("#simpleDropContainer #droppable"),
  };

  // ===== Actions =====
  visit() {
    cy.visit("/droppable");
  }

  dragAndDrop() {
    // Memakai mouse ASLI (cypress-real-events). jQuery UI butuh gerakan mouse
    // yang KONTINU (banyak langkah kecil), bukan satu lompatan, agar helper
    // mengikuti kursor dan event "drop" terpicu saat mouse dilepas.
    this.elements.draggable().then(($drag) => {
      const d = $drag[0].getBoundingClientRect();
      const startX = Math.round(d.left + d.width / 2);
      const startY = Math.round(d.top + d.height / 2);

      this.elements.droppable().then(($drop) => {
        const t = $drop[0].getBoundingClientRect();
        const endX = Math.round(t.left + t.width / 2);
        const endY = Math.round(t.top + t.height / 2);

        // 1. Tekan mouse di tengah draggable
        this.elements.draggable().realMouseDown({ position: "center" });

        // 2. Geser bertahap dari titik awal ke tengah droppable dalam STEPS langkah.
        //    body dipakai sebagai acuan agar (x, y) = koordinat absolut viewport.
        //    scrollBehavior:false supaya halaman tidak ter-scroll saat drag.
        const STEPS = 15;
        for (let i = 1; i <= STEPS; i++) {
          const x = Math.round(startX + ((endX - startX) * i) / STEPS);
          const y = Math.round(startY + ((endY - startY) * i) / STEPS);
          cy.get("body").realMouseMove(x, y, {
            position: "topLeft",
            scrollBehavior: false,
          });
        }

        // 3. Lepas mouse tepat di tengah droppable
        this.elements.droppable().realMouseUp({ position: "center" });
      });
    });
  }

  // ===== Assertions =====
  verifyDropped() {
    this.elements
      .droppable()
      .should("have.class", "ui-state-highlight")
      .and("contain.text", "Dropped!");
  }
}

module.exports = new DroppablePage();
