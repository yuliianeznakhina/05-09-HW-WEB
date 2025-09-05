        let name = prompt("Введіть своє ім'я:");
        alert("Привіт, " + name + "!");

        const currentYear = 2025;
        let birthYear = parseInt(prompt("Введіть рік вашого народження:"));
        let age = currentYear - birthYear;
        alert("Вам " + age + " років");

        let side = parseInt(prompt("Введіть довжину сторони квадрата:"));
        let perimeter = side * 4;
        alert("Периметр вашого квадрата: " + perimeter);

        let radius = parseInt(prompt("Введіть радіус кола:"));
        const pi = 3.14159;
        let area = pi * radius * radius;
        alert("Площа вашого кола: " + area);

        let distance = parseInt(prompt("Введіть відстань у км між двома містами:"));
        let time = parseInt(prompt("Введіть час у годинах, який вам потрібен, щоб туди дістатися:"));
        let speed = distance / time;
        alert("Вам потрібно рухатись зі швидкістю " + speed + " км/год.");
        
        const exchangeRate = 1.17;
        let usd = parseInt(prompt("Введіть долари:"));
        let eur = usd * exchangeRate;
        alert(usd + " USD = " + eur + " EUR");

        let capacity = parseInt(prompt("Введіть обсяг флешки:"));
        let files = capacity * 1000 /820;
        alert("на флешці поміститься " + files + " файлів розміром 820 МБ.");
 