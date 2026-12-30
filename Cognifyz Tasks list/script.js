
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".hidden").forEach((el)=>{
    observer.observe(el);
});
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
// ===== Greeting Alert =====

window.addEventListener("load", () => {

    let hour = new Date().getHours();
    let message = "";

    if(hour < 12){
        message = "Good Morning Akshaya!";
    }
    else if(hour < 18){
        message = "Good Afternoon Akshaya!";
    }
    else{
        message = "Good Evening Akshaya!";
    }

    alert(message);

});


// ===== Color Change Button =====

const colorBtn = document.getElementById("colorBtn");

if(colorBtn){

    colorBtn.addEventListener("click", () => {

        if(colorBtn.style.backgroundColor === "red"){
            colorBtn.style.backgroundColor = "#38bdf8";
        }
        else{
            colorBtn.style.backgroundColor = "red";
        }

    });

}


// ===== Calculator =====

function addNumbers(){

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let sum = num1 + num2;

    document.getElementById("result").innerHTML =
    "Result = " + sum;

}
