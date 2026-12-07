"use strict";

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const finePointer = window.matchMedia("(pointer: fine)").matches;

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const cursor = document.getElementById("cursor");
const planner = document.getElementById("planner");
const plannerStage = document.getElementById("plannerStage");
const plannerGrid = document.getElementById("plannerGrid");
const plannerHeading = document.getElementById("plannerHeading");
const plannerPeriod = document.getElementById("plannerPeriod");
const waitlistForm = document.getElementById("waitlistForm");
const formMessage = document.getElementById("formMessage");
const formNote = document.getElementById("formNote");

const plannerViews = {
  week: {
    heading: "My week",
    period: "7–13 December",
    columns: [
      {
        label: "Mon",
        number: "7",
        today: true,
        tasks: [
          {
            text: "Plan weekly priorities",
            color: "yellow"
          },
          {
            text: "Morning walk",
            color: "",
            done: true
          },
          {
            text: "Product review · 2 PM",
            color: "blue"
          }
        ]
      },
      {
        label: "Tue",
        number: "8",
        tasks: [
          {
            text: "Team check-in",
            color: "pink"
          },
          {
            text: "Write launch notes",
            color: ""
          }
        ]
      },
      {
        label: "Wed",
        number: "9",
        tasks: [
          {
            text: "Focus block · 90 min",
            color: "green"
          },
          {
            text: "Buy groceries",
            color: ""
          },
          {
            text: "Read 20 pages",
            color: "yellow"
          }
        ]
      },
      {
        label: "Thu",
        number: "10",
        tasks: [
          {
            text: "Calendar sync",
            color: "blue"
          },
          {
            text: "Dinner · 7 PM",
            color: ""
          }
        ]
      }
    ]
  },

  day: {
    heading: "My day",
    period: "Monday, 7 December",
    columns: [
      {
        label: "Morning",
        number: "8",
        today: true,
        tasks: [
          {
            text: "Morning routine",
            color: "yellow",
            done: true
          },
          {
            text: "Review priorities",
            color: ""
          }
        ]
      },
      {
        label: "Focus",
        number: "10",
        tasks: [
          {
            text: "Product strategy · 90 min",
            color: "green"
          },
          {
            text: "Write launch notes",
            color: ""
          }
        ]
      },
      {
        label: "Afternoon",
        number: "2",
        tasks: [
          {
            text: "Product review",
            color: "blue"
          },
          {
            text: "Reply to messages",
            color: "pink"
          }
        ]
      },
      {
        label: "Evening",
        number: "6",
        tasks: [
          {
            text: "Evening walk",
            color: "green"
          },
          {
            text: "Dinner with Alex",
            color: "yellow"
          }
        ]
      }
    ]
  },

  month: {
    heading: "My month",
    period: "December",
    columns: [
      {
        label: "Week",
        number: "1",
        today: true,
        tasks: [
          {
            text: "Launch planning",
            color: "yellow"
          },
          {
            text: "Team review",
            color: "blue"
          }
        ]
      },
      {
        label: "Week",
        number: "2",
        tasks: [
          {
            text: "Research sprint",
            color: "green"
          },
          {
            text: "Design system",
            color: "pink"
          }
        ]
      },
      {
        label: "Week",
        number: "3",
        tasks: [
          {
            text: "Build and test",
            color: "blue"
          },
          {
            text: "Customer calls",
            color: "yellow"
          }
        ]
      },
      {
        label: "Week",
        number: "4",
        tasks: [
          {
            text: "Release",
            color: "green"
          },
          {
            text: "Monthly reflection",
            color: ""
          }
        ]
      }
    ]
  }
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderPlanner(viewName) {
  const view = plannerViews[viewName];

  if (!view || !plannerGrid) {
    return;
  }

  plannerHeading.textContent = view.heading;
  plannerPeriod.textContent = view.period;

  plannerGrid.innerHTML = view.columns
    .map((column) => {
      const taskMarkup = column.tasks
        .map((task) => {
          const classNames = [
            "planner-task",
            task.color || "",
            task.done ? "done" : ""
          ]
            .filter(Boolean)
            .join(" ");

          return `
            <div class="${classNames}">
              ${escapeHtml(task.text)}
            </div>
          `;
        })
        .join("");

      return `
        <div class="planner-column ${column.today ? "today" : ""}">
          <div class="planner-column-heading">
            <span>${escapeHtml(column.label)}</span>
            <strong>${escapeHtml(column.number)}</strong>
          </div>

          ${taskMarkup}
        </div>
      `;
    })
    .join("");
}

function closeMobileMenu() {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

document.querySelectorAll(".view-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".view-tabs button").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderPlanner(button.dataset.view);
  });
});

renderPlanner("week");

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedItem = button.closest(".faq-item");
    const wasOpen = selectedItem.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("open");
    });

    if (!wasOpen) {
      selectedItem.classList.add("open");
    }
  });
});

if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        activeObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.13
    }
  );

  document.querySelectorAll(".reveal, .stagger").forEach((element) => {
    observer.observe(element);
  });
} else {
  document.querySelectorAll(".reveal, .stagger").forEach((element) => {
    element.classList.add("visible");
  });
}

if (!reducedMotion && finePointer) {
  document.addEventListener("mousemove", (event) => {
    cursor.style.opacity = "1";
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  document
    .querySelectorAll(
      "a, button, .feature-card, .integration-card, .planner-task"
    )
    .forEach((element) => {
      element.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
      });

      element.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
      });
    });

  plannerStage.addEventListener("mousemove", (event) => {
    const rectangle = plannerStage.getBoundingClientRect();
    const x = (event.clientX - rectangle.left) / rectangle.width - 0.5;
    const y = (event.clientY - rectangle.top) / rectangle.height - 0.5;

    planner.style.transform = `
      rotateX(${-y * 5}deg)
      rotateY(${x * 7}deg)
      rotateZ(1deg)
    `;
  });

  plannerStage.addEventListener("mouseleave", () => {
    planner.style.transform =
      "rotateX(0deg) rotateY(0deg) rotateZ(1.2deg)";
  });

  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rectangle = element.getBoundingClientRect();
      const x =
        (event.clientX - rectangle.left - rectangle.width / 2) * 0.12;
      const y =
        (event.clientY - rectangle.top - rectangle.height / 2) * 0.12;

      element.style.transform = `translate(${x}px, ${y}px)`;
    });

    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}

waitlistForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();

  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  const previousSignups = JSON.parse(
    window.localStorage.getItem("daymarkWaitlist") || "[]"
  );

  const alreadyJoined = previousSignups.some(
    (savedEmail) => savedEmail.toLowerCase() === email.toLowerCase()
  );

  if (!alreadyJoined) {
    previousSignups.push(email);

    window.localStorage.setItem(
      "daymarkWaitlist",
      JSON.stringify(previousSignups)
    );
  }

  waitlistForm.style.display = "none";
  formNote.style.display = "none";
  formMessage.classList.add("visible");

  formMessage.textContent = alreadyJoined
    ? "This email is already on the Daymark early-access list."
    : "You are on the Daymark early-access list.";
});

document.getElementById("currentYear").textContent =
  new Date().getFullYear();
