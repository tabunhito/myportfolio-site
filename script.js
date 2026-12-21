// 現在の年をフッターに表示
document.getElementById("year").textContent = new Date().getFullYear();

// モバイルナビの開閉
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// スクロールでカードをフェードイン
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Works の詳細モーダル
document.querySelectorAll("[data-open]").forEach((button) => {
  const dialog = document.getElementById(button.dataset.open);
  if (!dialog) return;
  button.addEventListener("click", () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});

document.querySelectorAll("dialog.modal").forEach((dialog) => {
  // ×ボタンで閉じる
  dialog.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => dialog.close());
  });
  // 背景（モーダルの外側）クリックで閉じる
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});

// お問い合わせフォーム
const form = document.querySelector(".contact-form");
const status = document.querySelector(".form-status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.className = "form-status";
  status.textContent = "";

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    status.classList.add("error");
    status.textContent = "すべての項目を入力してください。";
    return;
  }
  if (!emailPattern.test(email)) {
    status.classList.add("error");
    status.textContent = "メールアドレスの形式が正しくありません。";
    return;
  }

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("送信に失敗しました");
    status.classList.add("success");
    status.textContent = "送信しました。ありがとうございます。";
    form.reset();
  } catch (err) {
    status.classList.add("error");
    status.textContent = "送信に失敗しました。時間をおいて再度お試しください。";
  }
});
