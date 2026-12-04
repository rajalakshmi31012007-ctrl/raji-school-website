// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    document.getElementById("navMenu").classList.toggle("show");
  });
}

// News Slider
const newsList = [
  "Admissions Open for 2026-2027!",
  "Annual Sports Day on Jan 15th!",
  "Science Exhibition - All are Welcome!",
  "100% Pass in 10th & 12th - Congratulations!"
];
let newsIndex = 0;
function changeNews() {
  newsIndex = (newsIndex + 1) % newsList.length;
  document.getElementById("newsText").innerText = newsList[newsIndex];
}

// Admission Form
const form = document.getElementById("admissionForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("sName").value;
    const phone = document.getElementById("sPhone").value;
    if (phone.length < 10) {
      document.getElementById("formMsg").innerText = "❌ Please enter valid phone number!";
      return;
    }
    document.getElementById("formMsg").innerText = "✅ Thank you " + name + "! Application received. We will call you soon.";
    form.reset();
  });
}

// Contact Form
const cForm = document.getElementById("contactForm");
if (cForm) {
  cForm.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("contactMsg").innerText = "✅ Message sent! We will reply soon.";
    cForm.reset();
  });
}