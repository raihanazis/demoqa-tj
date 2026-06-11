const resizablePage = require("../pages/ResizablePage");

describe("Bonus - Resizable", () => {
  beforeEach(() => {
    resizablePage.visit();
  });

  it("Berhasil resize element menjadi ukuran 400 x 200", () => {
    resizablePage.resizeTo(400, 200);
    resizablePage.verifySize(400, 200);
  });
});
