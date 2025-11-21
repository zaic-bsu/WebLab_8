document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("numbers");
    const result = document.getElementById("result");
    const time = document.getElementById("time");

    document.getElementById("checkBtn").onclick = () => {
        const start = new Date();

        const arr = String(input.value).trim().split(/[\s,]+/).map(Number);

        if (arr.length !== 10 || arr.some(isNaN)) {
            result.textContent = "Введите ровно 10 чисел";
            return;
        }

        let count = 0;

        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] > 0 && arr[i + 1] < 0) count++;
            else if (arr[i] < 0 && arr[i + 1] > 0) count++;
        }

        result.textContent = "Смена знака: " + count;

        const end = new Date();
        time.textContent = "Время: " + (end - start) + " мс";
    };

    document.getElementById("clearBtn").onclick = () => {
        input.value = "";
        result.textContent = "";
        time.textContent = "";
    };
});
