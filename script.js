


//array per creare piu frasi diverse della sezione iniziale
var listaFrasiElementi = document.getElementById("Frase");
var listaFrasi = [
  "Benvenuto su Universum ☄️",
  "Scopri ogni segreto riguardante lo spazio 🕵️",
  "Stupisciti dei progressi dell'umanità 🧑‍🚀",
];
var i = 0;
var j = 0;
let canc = false;
function testo() {
  if (i < listaFrasi.length) {
    if (!canc) {
      if (j < listaFrasi[i].length) {
        listaFrasiElementi.innerHTML += listaFrasi[i].charAt(j);
        j++;
        setTimeout(testo, 100);
      } else {
        canc = true;
        setTimeout(testo, 2000);
      }
    } else {
      if (j > 0) {
        listaFrasiElementi.innerHTML = listaFrasi[i].substring(0, j - 1);
        j--;
        setTimeout(testo, 50);
      } else {
        canc = false;
        i++;
        if (i < listaFrasi.length) {
          setTimeout(testo, 500);
        } else {
          i = 0;
          setTimeout(testo, 1000);
        }
      }
    }
  }
}

testo();
