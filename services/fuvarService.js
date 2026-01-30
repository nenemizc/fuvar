import path from "path";
import { fileURLToPath } from "url";
import { readCSV, appendCSV } from "./csvService.js";
import Fuvar from "../models/Fuvar.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FUVAROK_PATH = path.join(__dirname, "..", "data", "fuvarok.csv");

export function getFuvarok() {
  return readCSV(FUVAROK_PATH).map(
    f => new Fuvar(f.fuvarosId, f.fogyasztas, f.uzemanyagAr, f.tavolsag)
  );
}

export function addFuvar(fuvar) {
  const line = `${fuvar.fuvarosId};${fuvar.fogyasztas};${fuvar.uzemanyagAr};${fuvar.tavolsag}`;
  appendCSV(FUVAROK_PATH, line);
}

export function legrövidebbUt() {
  const fuvarok = getFuvarok();
  if (fuvarok.length === 0) return null;
  return Math.min(...fuvarok.map(f => f.tavolsag));
}

export function legnagyobbFogyasztas() {
  const fuvarok = getFuvarok();
  if (fuvarok.length === 0) return null;

  return Math.max(...fuvarok.map(f => f.osszFogyasztas()));
}
