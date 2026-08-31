const pages = document.querySelectorAll(".page");

function showPage(number) {
  pages.forEach(page => {
    page.classList.remove("active");
  });

  const nextPage = document.getElementById(`page${number}`);

  if (nextPage) {
    nextPage.classList.add("active");
  }
}

function createHearts(x, y, amount = 10) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "heart-particle";
    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    const randomX = (Math.random() - 0.5) * 180;
    const randomY = -40 - Math.random() * 150;

    heart.style.setProperty("--x", `${randomX}px`);
    heart.style.setProperty("--y", `${randomY}px`);

    heart.style.fontSize = `${12 + Math.random() * 13}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1100);
  }
}

function heartBurst(button, amount = 12) {
  const rect = button.getBoundingClientRect();

  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  createHearts(x, y, amount);
}

/* 1. 봉투 */
const envelopeArea = document.getElementById("envelope");
const envelope = document.querySelector(".envelope");

envelopeArea.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    showPage(2);
  }, 900);
});

/* 2. 첫 하트 */
const heart1 = document.getElementById("heart1");

heart1.addEventListener("click", () => {
  heartBurst(heart1, 15);

  heart1.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.18)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 450,
      easing: "ease-out"
    }
  );

  setTimeout(() => {
    showPage(3);
  }, 500);
});

/* 3. 아니?? */
const noButton = document.getElementById("noButton");
const page3 = document.getElementById("page3");

let noClicked = false;

noButton.addEventListener("click", () => {
  if (!noClicked) {
    noClicked = true;
    page3.classList.add("no-clicked");

    const rect = noButton.getBoundingClientRect();

    createHearts(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      7
    );
  } else {
    page3.classList.add("no-clicked");

    const yesButton = document.getElementById("yesButton");

    yesButton.animate(
      [
        { transform: "scale(1.85)" },
        { transform: "scale(2.0)" },
        { transform: "scale(1.85)" }
      ],
      {
        duration: 350,
        easing: "ease-out"
      }
    );
  }
});

/* 4. 응! */
const yesButton = document.getElementById("yesButton");

yesButton.addEventListener("click", () => {
  heartBurst(yesButton, 18);

  yesButton.animate(
    [
      { transform: "scale(1.85)" },
      { transform: "scale(2.05)" },
      { transform: "scale(1.85)" }
    ],
    {
      duration: 400,
      easing: "ease-out"
    }
  );

  setTimeout(() => {
    showPage(4);
  }, 550);
});

/* 5. 두 번째 하트 */
const heart2 = document.getElementById("heart2");

heart2.addEventListener("click", () => {
  heartBurst(heart2, 18);

  heart2.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.18)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 450,
      easing: "ease-out"
    }
  );

  setTimeout(() => {
    showPage(5);
  }, 500);
});

/* 6. 세 번째 하트 */
const heart3 = document.getElementById("heart3");

heart3.addEventListener("click", () => {
  heartBurst(heart3, 25);

  heart3.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.2)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 500,
      easing: "ease-out"
    }
  );

  setTimeout(() => {
    showPage(6);
  }, 600);
});

/* 마지막 화면 하트 */
setInterval(() => {
  const lastPage = document.getElementById("page6");

  if (!lastPage.classList.contains("active")) {
    return;
  }

  const rect = lastPage.getBoundingClientRect();

  const x =
    rect.left +
    rect.width / 2 +
    (Math.random() - 0.5) * 180;

  const y = rect.top + rect.height / 2;

  createHearts(x, y, 1);
}, 900);
