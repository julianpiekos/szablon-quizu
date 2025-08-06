const pytanie = document.getElementById("pytanie");
const odp1 = document.getElementsByClassName("odpowiedz")[0];
const odp2 = document.getElementsByClassName("odpowiedz")[1];
const odp3 = document.getElementsByClassName("odpowiedz")[2];
const odp4 = document.getElementsByClassName("odpowiedz")[3];
const przycisk = document.getElementById("przycisk");

const pytania = ["WPISZ PYTANIE NR 1", "WPISZ PYTANIE NR 2", "WPISZ PYTANIE NR 3", "WPISZ PYTANIE NR 4", "WPISZ PYTANIE NR 5", "WPISZ PYTANIE NR 6", "WPISZ PYTANIE NR 7"];  // możesz wpisać kolejne pytania
const odp_dzi1 = ["WPISZ odp 1 do pytania 1", "WPISZ odp 1 do pytania 2", "WPISZ odp 1 do pytania 3", "WPISZ odp 1 do pytania 4", "WPISZ odp 1 do pytania 5", "WPISZ odp 1 do pytania 6", "WPISZ odp 1 do pytania 7"];  // jeśli kolejne pytania to kolejne elementy
const odp_dzi2 = ["WPISZ odp 2 do pytania 1", "WPISZ odp 2 do pytania 2", "WPISZ odp 2 do pytania 3", "WPISZ odp 2 do pytania 4", "WPISZ odp 2 do pytania 5", "WPISZ odp 2 do pytania 6", "WPISZ odp 2 do pytania 7"];  // jeśli kolejne pytania to kolejne elementy
const odp_dzi3 = ["WPISZ odp 3 do pytania 1", "WPISZ odp 3 do pytania 2", "WPISZ odp 3 do pytania 3", "WPISZ odp 3 do pytania 4", "WPISZ odp 3 do pytania 5", "WPISZ odp 3 do pytania 6", "WPISZ odp 3 do pytania 7"];  // jeśli kolejne pytania to kolejne elementy
const odp_dzi4 = ["WPISZ odp 4 do pytania 1", "WPISZ odp 4 do pytania 2", "WPISZ odp 4 do pytania 3", "WPISZ odp 4 do pytania 4", "WPISZ odp 4 do pytania 5", "WPISZ odp 4 do pytania 6", "WPISZ odp 4 do pytania 7"];  // jeśli kolejne pytania to kolejne elementy
const praw_odp_dzi = [1, 3, 2, 4, 1, 3, 2] // tu nr. prawidłowych odp. w kolejności zadań
let wynik = 0;
let odpWTymPytaniu;
let i = 0;
function generowanieZadania() {
    odpWTymPytaniu = 0;
    document.getElementsByClassName('odpowiedz')[0].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[1].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[2].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[3].style.backgroundColor = '#4e4e4e'
    pytanie.innerText = pytania[i];
    odp1.innerText = odp_dzi1[i];
    odp2.innerText = odp_dzi1[i];
    odp3.innerText = odp_dzi2[i];
    odp4.innerText = odp_dzi4[i];
    i++;
    if (i > pytania.length) {
        pokazywanieWyniku();
    }
}
function sprawdzanieZadania() {
    if (odpWTymPytaniu == praw_odp_dzi[i - 1] && i <= pytania.length) {
        wynik++;
    }
    generowanieZadania();
}
function pokazywanieWyniku() {
    document.querySelector('body>div').innerHTML = `
    <h1>twój wynik to: ${wynik}/${pytania.length}</h1>
    `;
}
function zaznaczanie(opcja) {
    document.getElementsByClassName('odpowiedz')[0].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[1].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[2].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[3].style.backgroundColor = '#4e4e4e'
    document.getElementsByClassName('odpowiedz')[opcja].style.backgroundColor = 'red';
}
generowanieZadania();