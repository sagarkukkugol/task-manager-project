loadProjects()

async function loadProjects(){

const res = await fetch("http://localhost:5000/api/projects")

const projects = await res.json()

const container=document.getElementById("project-container")

container.innerHTML=""

projects.forEach(p=>{

const card=document.createElement("div")

card.className="project-card"

card.innerHTML=`

<h3>${p.title}</h3>

<p>${p.description}</p>

<a href="${p.github}" target="_blank">GitHub</a>

`

container.appendChild(card)

})

}


new Typed("#typing",{

strings:["Full Stack Developer","Competitive Programmer","AI Enthusiast"],

typeSpeed:60,
backSpeed:40,
loop:true

})


tsParticles.load("particles",{

particles:{

number:{value:60},

size:{value:3},

move:{speed:1},

links:{enable:true}

}

})


document.getElementById("contactForm").addEventListener("submit",async(e)=>{

e.preventDefault()

const name=document.getElementById("name").value
const email=document.getElementById("email").value
const message=document.getElementById("message").value

await fetch("http://localhost:5000/api/contact",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({name,email,message})

})

alert("Message Sent!")

})