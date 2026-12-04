const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
}
document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.dataset.item || "Món ăn";
    const notice = document.querySelector(".cart-notice");
    if (notice) notice.textContent = `✓ Bạn đã chọn "${item}". Hãy tiếp tục gửi yêu cầu tại mục Đặt món nhé!`;
    button.textContent = "Đã chọn ✓";
    button.disabled = true;
  });
});