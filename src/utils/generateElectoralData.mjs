import fs from "node:fs/promises";

const SOURCE =
  "https://raw.githubusercontent.com/pkiage/data-Kenya-Counties-Constituencies-Wards/main/csv-Kenya-Counties-Constituencies-Wards.csv";

const response = await fetch(SOURCE);

if (!response.ok) {
  throw new Error(`Failed to fetch electoral data: ${response.status}`);
}

const csv = await response.text();

const parseCSVLine = (line) => {
  const values = [];
  let current = "";
  let quoted = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (char === "," && !quoted) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values;
};

const rows = csv
  .replace(/^\uFEFF/, "")
  .split(/\r?\n/)
  .filter(Boolean)
  .map(parseCSVLine);

const counties = new Map();

for (const row of rows.slice(1)) {
  const [
    countyId,
    countyName,
    constituencyId,
    constituencyName,
    wardId,
    wardName,
  ] = row;

  if (!countyId || !constituencyId || !wardId) continue;

  if (!counties.has(countyId)) {
    counties.set(countyId, {
      id: countyId.padStart(3, "0"),
      name: countyName,
      constituencies: [],
    });
  }

  const county = counties.get(countyId);

  let constituency = county.constituencies.find(
    (item) => item.id === constituencyId
  );

  if (!constituency) {
    constituency = {
      id: constituencyId,
      name: constituencyName,
      wards: [],
    };

    county.constituencies.push(constituency);
  }

  constituency.wards.push({
    id: wardId,
    name: wardName,
  });
}

const data = [...counties.values()];

const constituencyCount = data.reduce(
  (total, county) => total + county.constituencies.length,
  0
);

const wardCount = data.reduce(
  (total, county) =>
    total +
    county.constituencies.reduce(
      (sum, constituency) => sum + constituency.wards.length,
      0
    ),
  0
);

if (
  data.length !== 47 ||
  constituencyCount !== 290 ||
  wardCount !== 1450
) {
  throw new Error(
    `Invalid dataset: ${data.length} counties, ` +
    `${constituencyCount} constituencies, ${wardCount} wards`
  );
}

await fs.mkdir("src/data", { recursive: true });

await fs.writeFile(
  "src/data/kenyaElectoralUnits.json",
  JSON.stringify(data, null, 2),
  "utf8"
);

console.log("Electoral dataset generated successfully!");
console.log(`Counties: ${data.length}`);
console.log(`Constituencies: ${constituencyCount}`);
console.log(`Wards: ${wardCount}`);