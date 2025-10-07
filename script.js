document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("loginModal");
  const closeBtn = document.getElementById("closeBtn");
  const loginLink = document.querySelector(".login-link");
  const form = document.getElementById("loginForm");

 
  if (!localStorage.getItem("userData")) {
    modal.style.display = "block";
  }


  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "block";
  });

  
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });


  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const name = document.getElementById("name").value;
    const password = document.getElementById("password").value;


    localStorage.setItem("userData", JSON.stringify({ email, name, password }));
    alert("Details saved successfully!");
    modal.style.display = "none";
  });

  
  document.querySelectorAll('.dropdown').forEach(item => {
    item.addEventListener('click', () => {
      alert('Dropdown clicked (future feature)');
    });
  });
});
