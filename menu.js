import readline from "readline";
import path from "path";
import { fileURLToPath } from "url";

import { readCSV } from "./services/csvService.js";
import {
  getFuvarok,
  addFuvar,
  legrövidebbUt,
  legnagyobbFogyasztas
} from "./services/fuvarService.js";

import Fuvar from "./models/Fuvar.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FUVAROSOK_PATH = path.join(__dirname, "data", "fuvarosok.csv");


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

export default function menu() {
  console.log(`
1. Új fuvar felvitele
2. Fuvarosok listája
3. Fuvarok listája
4. Legrövidebb út
5. Legnagyobb fogyasztás
0. Kilépés
`);
  rl.question("Választás: ", handleMenu);
}

function handleMenu(choice) {
  switch (choice) {
    case "1":ujFuvar();break;
    case "2":listFuvarosok();break;
    case "3":listFuvarok();break;
    case "4":console.log("Legrövidebb:", legrövidebbUt(), "km");menu();break;
    case "5":console.log("Legnagyobb fogyasztás:", legnagyobbFogyasztas(), "liter");menu();break;
    case "0":rl.close();break;
    default:menu();
  }
}

function listFuvarosok() {
  const fuvarosok = readCSV(FUVAROSOK_PATH);
  fuvarosok.forEach(f => console.log(`${f.id}. ${f.nev}`));
  menu();
}

function listFuvarok() {
  const fuvarok = getFuvarok();
  if (fuvarok.length === 0) {
    console.log("Nincs még felvett fuvar.");
  } else {
    fuvarok.forEach(f =>
      console.log(`Fuvaros ID: ${f.fuvarosId}, Távolság: ${f.tavolsag} km`)
    );
  }
  menu();
}

function ujFuvar() {
  rl.question("Fuvaros ID: ", id => {
    rl.question("Fogyasztás (l/100km): ", fogy => {
      rl.question("Üzemanyag ár (Ft/l): ", ar => {
        rl.question("Távolság (km): ", tav => {
          addFuvar(new Fuvar(id, fogy, ar, tav));
          console.log("Fuvar rögzítve ✔");
          menu();
        });
      });
    });
  });
}
