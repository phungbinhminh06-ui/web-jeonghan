document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".title");
  if (title) {
    title.addEventListener("click", () => {
      alert("Chào mừng bạn đến với trang về Yoon Jeonghan (SEVENTEEN)!");
    });
  }
});