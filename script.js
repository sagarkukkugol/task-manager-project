// ================= PROJECTS =================
loadProjects()

async function loadProjects(){
  try {
    const res = await fetch("http://localhost:5000/api/projects")
    const projects = await res.json()

    const container = document.getElementById("project-container")
    container.innerHTML = ""

    projects.forEach(p => {
      const card = document.createElement("div")
      card.className = "project-card"

      card.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <a href="${p.github}" target="_blank">GitHub</a>
      `

      container.appendChild(card)
    })

  } catch (error) {
    console.log("Error loading projects:", error)
  }
}


// ================= TYPING EFFECT =================
new Typed("#typing", {
  strings: ["MERN Developer", "Problem Solver", "Tech Enthusiast"],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true
})


// ================= PARTICLES =================
tsParticles.load("particles", {
  particles: {
    number: { value: 80 },

    color: { value: "#22c55e" },

    links: {
      enable: true,
      distance: 150,
      color: "#22c55e",
      opacity: 0.4,
      width: 1
    },

    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: true,
      straight: false,
      outModes: "out"
    },

    size: {
      value: { min: 1, max: 4 }
    },

    opacity: {
      value: 0.6
    }
  },

  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse"
      },
      onClick: {
        enable: true,
        mode: "push"
      }
    },

    modes: {
      repulse: {
        distance: 100
      },
      push: {
        quantity: 4
      }
    }
  }
})


// ================= CONTACT FORM =================
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault()

  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const message = document.getElementById("message").value

  const btn = document.querySelector("#contactForm button")

  btn.innerText = "Sending..."

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    })

    console.log("Response:", res)

    btn.innerText = "Sent ✅"

    // ✅ Clear form
    document.getElementById("contactForm").reset()

  } catch (error) {
    console.log("Error:", error)
    btn.innerText = "Error ❌"

    document.getElementById("contactForm").reset()
  }

  setTimeout(() => {
    btn.innerText = "Send Message"
  }, 2000)
})


// ================= SCROLL ANIMATION (FINAL STEP) =================
window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach(sec => {
    if (window.scrollY > sec.offsetTop - 300) {
      sec.style.opacity = 1
      sec.style.transform = "translateY(0px)"
    }
  })
})