const fs = require("fs");
const path = require("path");

const genIndex = function (markup) {
  let html = fs.readFileSync(path.join(__dirname, "../src/template.html"), {
    encoding: "utf-8",
  });

  const name = process.env.NICKNAME || process.env.NAME || "Friend";

  if (!markup.length) {
    markup = `<p>Hey ${name}!</p><p>Today is your special day, and we want you to feel truly celebrated.</p><p>Wishing you a birthday as wonderful and bright as you are. May this year be filled with joy, laughter, and every happiness you deserve.</p><p>Here is to an amazing year ahead!</p>`;
  }

  const readTime = (markup.split(" ").length / 200) * 60;
  const readVar = `<style>:root{
      --readTime: ${Math.round(readTime) + 15}s;
    }</style>`;

  html = html
    .replace("{{^READ_TIME}}", readVar)
    .replace("{{^SCROLL_MSG}}", markup)
    .replace(
      "{{^HBD_MSG}}",
      process.env.HBD_MSG || "Wish you a very Happy Birthday"
    )
    .replace("{{^NAME}}", process.env.NAME)
    .replace("{{^NICKNAME}}", process.env.NICKNAME || process.env.NAME);

  fs.writeFileSync(path.join(__dirname, "../src/index.html"), html, {
    encoding: "utf-8",
  });
  console.log("Index Generated");
};

module.exports = genIndex;
