(function () {
  const $ = (selector, context = document) =>
    context.querySelector(selector);

  const $$ = (selector, context = document) =>
    [...context.querySelectorAll(selector)];

  // Keep the site blue-only.
  document.documentElement.dataset.theme = "blue";

  // Update the footer year.
  const year = $("#year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Remove old navigation links to the section that was removed.
  $$('a[href="#beyond"], a[href="../index.html#beyond"]').forEach(link => {
    link.remove();
  });

  // MIPS processor stage explorer.
  const stageBox = $("#stageDesc");
  const stageButtons = $$(".stage");

  if (stageBox && stageButtons.length) {
    const descriptions = {
      fetch:
        "<b>Fetch.</b> The program counter sends an address to instruction memory, the instruction is read into the instruction register, and the PC moves to the next instruction.",

      decode:
        "<b>Decode.</b> The control unit reads the opcode and function fields while the register file reads the source registers. Immediates are sign-extended.",

      execute:
        "<b>Execute.</b> The ALU performs arithmetic or logic, calculates load and store addresses, or compares values for branches.",

      memory:
        "<b>Memory.</b> Loads read from data memory and stores write to it. Instructions that do not access memory skip this step.",

      writeback:
        "<b>Writeback.</b> The result from the ALU or memory is written into the destination register."
    };

    const showStage = button => {
      const description = descriptions[button.dataset.stage];
      if (!description) return;

      stageButtons.forEach(stage => {
        const active = stage === button;
        stage.classList.toggle("active", active);
        stage.setAttribute("aria-pressed", String(active));
      });

      stageBox.innerHTML = description;
    };

    stageButtons.forEach(button => {
      button.type = "button";
      button.addEventListener("click", () => showStage(button));
    });

    const initialStage =
      stageButtons.find(button => button.classList.contains("active")) ||
      stageButtons[0];

    showStage(initialStage);
  }

  // Remove gallery blocks if all their images failed to load.
  window.addEventListener("load", () => {
    $$(".gallery").forEach(gallery => {
      if (!gallery.querySelector(".shot")) {
        const block = gallery.closest(".block");
        if (block) block.remove();
      }
    });
  });
})();