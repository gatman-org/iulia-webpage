(() => {
  const btn = document.querySelector(".nav-btn");
  const panel = document.getElementById("nav");
  const toggle = (open) => {
    btn.setAttribute("aria-expanded", open);
    panel.classList.toggle("open", open);
  };
  btn.addEventListener("click", () => toggle(btn.getAttribute("aria-expanded") !== "true"));
  panel.addEventListener("click", (e) => e.target.closest("a") && toggle(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && toggle(false));

  // Blog category filter
  const filters = document.querySelector("[data-filters]");
  filters?.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filters.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".post").forEach((p) => {
      p.hidden = b.dataset.cat !== "" && p.dataset.cat !== b.dataset.cat;
    });
  });

  // Forms: send in place, and never pretend a request was delivered
  document.querySelectorAll("[data-form]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = form.querySelector(".status");
      const submit = form.querySelector("[type=submit]");
      const say = (text, ok) => {
        status.textContent = text;
        status.classList.toggle("ok", ok);
      };
      const action = form.getAttribute("action");
      if (!action) return say(form.dataset.off, false);
      submit.disabled = true;
      try {
        const res = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        say(form.dataset.ok, true);
      } catch {
        say(form.dataset.err, false);
      } finally {
        submit.disabled = false;
      }
    });
  });
})();
