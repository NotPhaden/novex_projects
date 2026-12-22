import fs from "node:fs";
import path from "node:path";

const link = process.argv[2];

if (!link || !/^https:\/\/(discord\.gg|discord\.com\/invite|dsc\.gg)\/[A-Za-z0-9-]+\/?$/.test(link)) {
  console.error("Link Discord invalid!");
  process.exit(1);
}

let count = 0;

function scan(dir) {
  if (!fs.existsSync(dir)) return;

  for (const item of fs.readdirSync(dir, {withFileTypes:true})) {
    const file = path.join(dir, item.name);

    if (item.isDirectory()) {
      scan(file);
    } else if (/\.(tsx|ts|jsx|js|json|html|css)$/.test(file)) {
      const old = fs.readFileSync(file, "utf8");

      const updated = old.replace(
        /https?:\/\/(?:www\.)?(?:discord\.gg\/[A-Za-z0-9-]+|discord\.com\/invite\/[A-Za-z0-9-]+|dsc\.gg\/[A-Za-z0-9-]+)/g,
        link
      );

      if (old !== updated) {
        fs.writeFileSync(file, updated);
        console.log("Actualizat: " + file);
        count++;
      }
    }
  }
}

scan("src");
scan("public");

console.log("Gata! Fisiere modificate: " + count);
