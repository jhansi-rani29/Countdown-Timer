let input = document.getElementById("target-date");
let button = document.getElementById("calculate-btn");
let p = document.getElementById("result");

button.addEventListener("click",()=>{
    let targetDate = new Date(input.value);
    let now = new Date();
    let diff = targetDate - now ;

    let days = Math.floor(diff / 86400000);
    let remainder1 = diff - (days * 86400000);

    let hours = Math.floor(remainder1 / 3600000);
    let remainder2=remainder1-(hours*3600000);

    let mins=Math.floor(remainder2 / 60000);
    let remainder3 = remainder2 - (mins* 60000);

    let seconds = Math.floor(remainder3 / 1000);
   

p.textContent =`${days} days, ${hours} hours, ${mins} mins, ${seconds} seconds`;
});