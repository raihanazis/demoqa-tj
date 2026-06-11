const droppablePage = require("../pages/DroppablePage");

describe("Bonus - Droppable (Drag and Drop)", () => {
  beforeEach(() => {
    droppablePage.visit();
  });

  it("Berhasil melakukan drag and drop element", () => {
    droppablePage.dragAndDrop();
    droppablePage.verifyDropped();
  });
});
