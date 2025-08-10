#!/usr/bin/env node
import { writeFileSync, existsSync } from "fs";
import { execSync } from "child_process";
import readline from "readline";

const prettierrc = {
  plugins: [
    "prettier-plugin-organize-imports",
    "prettier-plugin-multiline-arrays",
    "prettier-plugin-tailwindcss",
  ],
};

function askQuestion(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) =>
    rl.question(query, (ans) => {
      rl.close();
      resolve(ans.trim().toLowerCase());
    })
  );
}

async function main() {
  // Verifica se o arquivo já existe
  if (existsSync(".prettierrc")) {
    const answer = await askQuestion(
      "⚠️ O arquivo .prettierrc já existe. Deseja sobrescrever? (y/n) "
    );
    if (answer !== "y") {
      console.log("❌ Operação cancelada. Nenhuma alteração feita.");
      return;
    }
  }

  // Cria ou sobrescreve o arquivo
  writeFileSync(".prettierrc", JSON.stringify(prettierrc, null, 2));
  console.log("✅ .prettierrc criado/atualizado com sucesso!");

  // Detecta gerenciador de pacotes
  let packageManager = "npm";
  try {
    const userAgent = process.env.npm_config_user_agent || "";
    if (userAgent.includes("pnpm")) packageManager = "pnpm";
    if (userAgent.includes("yarn")) packageManager = "yarn";
  } catch {}

  // Dependências do Prettier
  const deps = [
    "prettier",
    "prettier-plugin-organize-imports",
    "prettier-plugin-multiline-arrays",
    "prettier-plugin-tailwindcss",
  ];

  console.log(`📦 Instalando dependências com ${packageManager}...`);
  if (packageManager === "npm") {
    execSync(`npm install -D ${deps.join(" ")}`, { stdio: "inherit" });
  } else if (packageManager === "pnpm") {
    execSync(`pnpm add -D ${deps.join(" ")}`, { stdio: "inherit" });
  } else if (packageManager === "yarn") {
    execSync(`yarn add -D ${deps.join(" ")}`, { stdio: "inherit" });
  }

  console.log("🎉 Configuração do Prettier finalizada!");
}

main();
