const body = document.body;
const box = document.querySelector("#themeBox"); 
const text = box.querySelector("p"); 
const buttons = document.querySelectorAll(".theme-btn"); 

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

    
        body.style.backgroundImage = `url(${btn.dataset.bodyImg})`;
        body.style.backgroundSize = "cover";
        body.style.backgroundPosition = "center";
        body.style.backgroundRepeat = "no-repeat";

    
        box.style.backgroundColor = btn.dataset.boxColor;


        box.style.color = btn.dataset.text;

        
        text.innerHTML = `You changed theme to ${btn.innerText}`;
    });
});
