const symbols = ["★", "♥", "✦", "✧", "✨", "🔮"];

const colors = [
"#ffffff",
"#e0aaff",
"#c77dff",
"#9d4edd",
"#7b2cbf",
"#00f5ff"
];

function createFloating() {

const item = document.createElement("div");

item.className = "floating";

item.textContent =
symbols[Math.floor(Math.random()*symbols.length)];

item.style.left = Math.random()*100 + "vw";

item.style.fontSize =
(Math.random()*20+10)+"px";

item.style.color =
colors[Math.floor(Math.random()*colors.length)];

item.style.animationDuration =
(Math.random()*5+5)+"s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},10000);

}

setInterval(createFloating,200);
