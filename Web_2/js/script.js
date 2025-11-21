function Mammal(name, weight, habitat) {
    this.name = name;
    this.weight = weight;
    this.habitat = habitat;

    this.getInfo = function () {
        return `${this.name} — ${this.habitat}`;
    };

    this.isHeavy = function () {
        return this.weight > 100;
    };
}

const mammals = [
    new Mammal("Тигр", 220, "джунгли"),
    new Mammal("Еж", 1, "лес"),
    new Mammal("Слон", 5400, "саванна"),
    new Mammal("Крот", 0.1, "подземелье"),
    new Mammal("Волк", 45, "леса"),
    new Mammal("Белка", 0.3, "лес"),
    new Mammal("Панда", 120, "леса Китая"),
    new Mammal("Кенгуру", 85, "Австралия"),
    new Mammal("Медведь", 300, "тайга"),
    new Mammal("Ягуар", 95, "тропики")
];

const list = document.getElementById("list");

function render(arr) {
    list.innerHTML = "";
    arr.forEach(m => {
        const c = document.createElement("div");
        c.className = "card";
        c.innerHTML = `
            <strong>${m.getInfo()}</strong><br>
            Вес: ${m.weight} кг<br>
            ${m.isHeavy() ? "Крупное животное" : "Небольшое животное"}
        `;
        list.appendChild(c);
    });
}

render(mammals);

// кнопки
document.getElementById("showHeavy").onclick = () => {
    render(mammals.filter(m => m.isHeavy()));
};

document.getElementById("showAll").onclick = () => {
    render(mammals);
};
