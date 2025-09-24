import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const replacements = {
  "__URL__": `"${process.env.AMO_URL}"`,
};

let code = fs.readFileSync("src/AmoCRM.tpl.gs", "utf-8");

for (const [key, value] of Object.entries(replacements)) {
  code = code.replace(new RegExp(key, "g"), value);
}

fs.writeFileSync("src/Code.gs", code, "utf-8");

console.log("✅ Code.gs сгенерирован");
