document.getElementById("year").textContent = new Date().getFullYear();

// IntersectionObserver reveal
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll(".reveal, .card, .avatar-card, .skills-grid .skill-pill")
  .forEach((el) => {
    io.observe(el);
  });

// Smooth nav highlight (basic)
const navLinks = document.querySelectorAll('nav a[href^="#"]');
navLinks.forEach((a) =>
  a.addEventListener("click", (ev) => {
    ev.preventDefault();
    const id = a.getAttribute("href");
    document
      .querySelector(id)
      .scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, null, id);
  })
);

// Contact form (local demo)
function handleForm(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const msg = document.getElementById("message").value.trim();
  const notice = document.getElementById("formNotice");
  if (!name || !msg) {
    notice.textContent = "Please enter name and message.";
    return false;
  }
  notice.textContent =
    "Thanks! This is a demo form — open your email client to send the message.";
  // open mailto with prefilled subject/body
  const mail = `mailto:mahmoudellaithy099@gmail.com?subject=${encodeURIComponent(
    "Website message from " + name
  )}&body=${encodeURIComponent(msg)}`;
  window.location.href = mail;
  return false;
}

// tiny parallax float for shapes
window.addEventListener("mousemove", (e) => {
  const s1 = document.querySelector(".shape.s1");
  const s2 = document.querySelector(".shape.s2");
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  if (s1)
    s1.style.transform = `translate(${x * 12}px, ${y * 8}px) rotate(30deg)`;
  if (s2)
    s2.style.transform = `translate(${x * -12}px, ${y * -6}px) rotate(-12deg)`;
});
