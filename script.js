document.addEventListener("DOMContentLoaded", function(){

    setupHamburgerMenu();
    setupBackToTop();
    setupFormValidation();
    loadProducts();
    setupFAQ();

});

// This is the hambuger menu toggle allowing for the menu to be shown and hidden on smaller screens. It also makes sure that when a link is clicked, the menu will close.

function setupHamburgerMenu(){

    const hamburger=document.getElementById("hamburger");
    const navList=document.querySelector(".nav-list");

if(!hamburger) return;

hamburger.addEventListener("click",function(){
navList.classList.toggle("active");
});

// when a navigation link is clicked, the menu will close automatically, this in my opinion greatly improves the user experience on mobile devices.
document.querySelectorAll(".nav-list a").forEach(link=>{
    link.addEventListener("click",function(){
        navList.classList.remove("active");
});
});

}

// This section is for the back to the top button, when the users scroll down too far the button will appear and let them return back to the top of the page, I did ask gemini for help with a bit of this code, simply the part about the scolling back to the top, I think now its quite effecient
function setupBackToTop(){

const btn=document.getElementById("topBtn");
if(!btn) return;

    window.addEventListener("scroll",function(){

if(window.scrollY>300){
    btn.style.display="block";
}else{
    btn.style.display="none";
}

});
// this was the part I asked gemini for help with, the SMOOTHNESS of the page is really what I had trouble with
    btn.addEventListener("click",function(){
    window.scrollTo({top:0,behavior:"smooth"});
});

}

// The contact form validation, its quite simple but it checks on the client side if the user has enterend a name, a valid email and shows messages when attempting to submit the form if invalid
function setupFormValidation(){

    const form=document.getElementById("contactForm");
if(!form) return;

form.addEventListener("submit",function(e){

e.preventDefault();

let valid=true;

    const name=document.getElementById("name");
    const email=document.getElementById("email");
    const message=document.getElementById("message");

    const nameError=document.getElementById("nameError");
    const emailError=document.getElementById("emailError");
    const messageError=document.getElementById("messageError");

    nameError.textContent="";
    emailError.textContent="";
    messageError.textContent="";

if(name.value.trim()===""){
nameError.textContent="Please enter your name";
valid=false;
}

// Orgininally I had an issue with this as i made the pattern too strict, but I found a more simple pattern that works for most cases, I also tested it with some invalid emails and it seems to work well
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!email.value.match(emailPattern)){
    emailError.textContent="Enter a valid email";
valid=false;
}

if(message.value.length<10){
    messageError.textContent="Message must be at least 10 characters";
valid=false;
}

if(valid){

const success = document.createElement("p");

    success.textContent = "Thanks! We'll get back to you soon.";

    success.classList.add("success-message");

form.appendChild(success);

form.reset();

}

});

}

// for this next section I had a little trouble with how it loops, I understood the concept but I wanted to make sure it was being done correctly so I asked gemini to explain it and give an example
// this is the dynamic product rendering, I created an array of products and then looped through them to create cards for each product, this way if I wanted to add more products in the future we can simply add them to the array and they will be rendered on the page 
function loadProducts(){

const products=[

    {name:"Energy Boost Bar",vitamins:"B12 + Iron",description:"Perfect for busy mornings."},

    {name:"Protein Power Bar",vitamins:"Protein + Magnesium",description:"Helps muscle recovery."},

    {name:"Immunity Bar",vitamins:"Vitamin C + Zinc",description:"Supports immune health."},

    {name:"Focus Bar",vitamins:"Omega 3 + B6",description:"Improves concentration."},

    {name:"Daily Balance Bar",vitamins:"Multi Vitamin Blend",description:"Complete daily nutrition."},

    {name:"Calm Bar",vitamins:"Magnesium + Ashwagandha",description:"Helps reduce stress."}

];

    const container=document.getElementById("productContainer");
if(!container) return;

products.forEach(product=>{

    const card=document.createElement("article");
card.classList.add("card");

card.innerHTML=`
<h3>${product.name}</h3>
<p><strong>Nutrients:</strong> ${product.vitamins}</p>
<p>${product.description}</p>
`;

container.appendChild(card);

});

}

// Accordion FAQ Section, allowing the user to click on a question and have the answer show up, if they click on another question the previous answer will hide and the new one will show, I think this feature is awesome and really makes for a good interactive user experience
function setupFAQ(){

const questions=document.querySelectorAll(".faq-question");

questions.forEach(q=>{

q.addEventListener("click",function(){

const answer=this.nextElementSibling;

document.querySelectorAll(".faq-answer").forEach(a=>{
    if(a!==answer){
    a.style.display="none";
}
});

    answer.style.display=answer.style.display==="block"?"none":"block";

});

});

}