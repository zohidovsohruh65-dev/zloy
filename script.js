let clicks = Number(localStorage.getItem("clicks")) || 0;
let power = Number(localStorage.getItem("power")) || 1;
let price = Number(localStorage.getItem("price")) || 10;
let boosts = Number(localStorage.getItem("boosts")) || 0;

const achList = document.getElementById("achList");
const unlocked = JSON.parse(localStorage.getItem("achs")) || [];

const achievements = [
    { id: 1, text: "100 кликов", check: () => clicks >= 100 },
    { id: 2, text: "500 кликов", check: () => clicks >= 500 },
    { id: 3, text: "10 покупок", check: () => boosts >= 10 }
];

function clickBtn() {
    clicks += power;
    save();
    update();
    checkAch();
}

function buyBoost() {
    if (clicks >= price) {
        clicks -= price;
        power += 1;
        price = Math.floor(price * 1.7);
        boosts++;
        save();
        update();
        checkAch();
    } else {
        alert("❌ Не хватает кликов");
    }
}

function update() {
    document.getElementById("clicks").textContent = clicks;
    document.getElementById("power").textContent = power;
    document.getElementById("price").textContent = price;
}

function save() {
    localStorage.setItem("clicks", clicks);
    localStorage.setItem("power", power);
    localStorage.setItem("price", price);
    localStorage.setItem("boosts", boosts);
    localStorage.setItem("achs", JSON.stringify(unlocked));
}

function checkAch() {
    achievements.forEach(a => {
        if (a.check() && !unlocked.includes(a.id)) {
            unlocked.push(a.id);
            const li = document.createElement("li");
            li.textContent = "🏆 " + a.text;
            achList.appendChild(li);
            save();
        }
    });
}

update();
checkAch();
