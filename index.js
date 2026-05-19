console.log("Whitepace Loaded");

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{
    card.addEventListener("mouseover",()=>{
        card.style.boxShadow="0 10px 25px rgba(0,0,0,0.2)";
    });

    card.addEventListener("mouseout",()=>{
        card.style.boxShadow="none";
    });
});

const plans=document.querySelectorAll(".plan");

plans.forEach(plan=>{
plan.addEventListener("click",()=>{
plans.forEach(p=>p.classList.remove("active"));
plan.classList.add("active");
});
});