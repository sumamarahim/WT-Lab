// Mobile Menu

document.getElementById("menuBtn")
.addEventListener("click", () => {

    document.getElementById("navLinks")
    .classList.toggle("show");

});

// Accordion

const accordions =
document.querySelectorAll(".accordion-btn");

accordions.forEach(btn => {

    btn.addEventListener("click", () => {

        let content =
        btn.nextElementSibling;

        if(content.style.display === "block"){
            content.style.display = "none";
        }
        else{
            content.style.display = "block";
        }

    });

});

// Form Validation

document.getElementById("contactForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    let valid = true;

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let message =
    document.getElementById("message").value.trim();

    document.getElementById("nameError").innerText="";
    document.getElementById("emailError").innerText="";
    document.getElementById("messageError").innerText="";

    if(name === ""){
        document.getElementById("nameError")
        .innerText="Name is required";
        valid=false;
    }

    if(email === ""){
        document.getElementById("emailError")
        .innerText="Email is required";
        valid=false;
    }

    if(message === ""){
        document.getElementById("messageError")
        .innerText="Message is required";
        valid=false;
    }

    if(!valid) return;

    // API Submit

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,
                email,
                message
            })
        }
    );

    const data = await response.json();

    alert("Data Submitted Successfully");
    console.log(data);

});

// API Display

async function loadData(){

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    const data = await response.json();

    let output="";

    data.forEach(post => {

        output += `
            <div class="card">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </div>
        `;
    });

    document.getElementById("apiData")
    .innerHTML = output;
}

loadData();