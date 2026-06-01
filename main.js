let ism = prompt("Ismingizni kiriting");
let yil = +prompt("Hozirgi yilni kiriting");
let tugilgan = +prompt("Tug'ilgan yilingizni kiriting");

let natija = yil - tugilgan;

alert("Salom " + ism + ", yoshingiz " + natija + " da");


alert("Misolar ishlang !")



let soni = +prompt("Nechta misol ishlamoqchisiz ?");

for (let i = 1; i <= soni; i++) {
    let a = Math.floor(Math.random() * 100);
    let b = Math.floor(Math.random() * 100);

    let javob = +prompt(`${a} + ${b} = ?`);

    let togriJavob = a + b;

    if (javob === togriJavob) {
        console.log(`To'g'ri (${a} + ${b} = ${togriJavob})`);
    } else {
        console.log(
            `Noto'g'ri. Siz: ${javob}, To'g'ri javob: ${togriJavob}`
        );
    }
}







