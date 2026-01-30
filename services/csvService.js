import fs from "fs";

export function readCSV(path) {
  if (!fs.existsSync(path)) return [];

  const content = fs.readFileSync(path, "utf8").trim();
  if (!content) return [];

  const lines = content.split(/\r?\n/);
  const headers = lines.shift().split(";");

  return lines.map(line => {
    const values = line.split(";");
    const obj = {};
    headers.forEach((h, i) => (obj[h] = values[i]));
    return obj;
  });
}

export function appendCSV(path, line) {
  fs.appendFileSync(path, line + "\n", "utf8");
}