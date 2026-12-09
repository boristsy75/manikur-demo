/* Квиз-калькулятор */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll(".quiz__step"));
  var bar = document.getElementById("quizBar");
  var stepNum = document.getElementById("quizStepNum");
  var priceEl = document.getElementById("quizPrice");
  var summaryEl = document.getElementById("quizSummary");
  var form = document.getElementById("quizForm");
  var resetBtn = document.getElementById("quizReset");

  var current = 1;
  var answers = [];

  function fmt(n) {
    return n.toLocaleString("ru-RU") + " ₽";
  }

  function show(step) {
    current = step;
    steps.forEach(function (s) {
      s.classList.toggle("is-active", Number(s.dataset.step) === step);
    });
    if (bar) {
      bar.style.width = step <= 3 ? (step / 3) * 100 + "%" : "100%";
    }
    if (stepNum) {
      stepNum.textContent = step <= 3 ? "Шаг " + step + " из 3" : "Готово";
    }
  }

  document.querySelectorAll(".quiz__option").forEach(function (btn) {
    btn.addEventListener("click", function () {
      answers[current - 1] = {
        price: Number(btn.dataset.price) || 0,
        name: btn.dataset.name || ""
      };
      if (current < 3) {
        show(current + 1);
      } else {
        var total = answers.reduce(function (sum, a) { return sum + (a ? a.price : 0); }, 0);
        if (priceEl) priceEl.textContent = fmt(total);
        if (summaryEl) {
          summaryEl.textContent = answers
            .map(function (a) { return a ? a.name : ""; })
            .filter(Boolean)
            .join(" · ");
        }
        show(4);
      }
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      var btn = form.querySelector("button");
      if (input && input.value.trim() === "") {
        input.focus();
        return;
      }
      btn.textContent = "Заявка записана (демо)";
      btn.disabled = true;
      btn.style.background = "var(--accent-dark)";
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      answers = [];
      if (form) {
        var btn = form.querySelector("button");
        btn.textContent = "Записаться на это время";
        btn.disabled = false;
        btn.style.background = "";
        form.reset();
      }
      show(1);
    });
  }
})();

/* Появление секций при скролле */
(function () {
  var sections = document.querySelectorAll(".section, .quiz__card, .hero__inner");
  sections.forEach(function (el) { el.classList.add("reveal"); });

  if (!("IntersectionObserver" in window)) {
    sections.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(function (el) { observer.observe(el); });
})();
