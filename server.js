const express = require("express");

const app = express();
const port = 3000;

const profile = {
  name: "Camper Bot",
  hobbies: ["cycling", "boating", "guitar"],
  skills: ["JavaScript", "Node.js", "Express.js"],
};

app.get("/", (req, res) => res.send("Welcome to Camper Bot's homepage!"));
app.get("/hobbies", (req, res) => res.send("I cycle, go boating, and play guitar."));
app.get("/skills", (req, res) => res.send("JavaScript, Node.js, and Express.js!"));
app.get("/api/profile", (req, res) => res.json(profile));

app.get("/profile", (req, res) => {
  res.type("html").send(`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rodianto | Profil Developer</title>
<style>
:root{color-scheme:dark;--bg:#0d171a;--panel:#162529;--line:#30464a;--text:#f5f4eb;--muted:#bac9c5;--accent:#b7f77c}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 85% 0%,#22413f,transparent 55%),var(--bg);color:var(--text);font:16px/1.6 system-ui,sans-serif}main{width:min(940px,calc(100% - 36px));margin:auto;padding:34px 0 60px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:24px;border-bottom:1px solid var(--line)}header a{color:var(--muted);text-decoration:none}.mark{background:var(--accent);color:#17241a;border-radius:10px;padding:7px 12px;font-weight:900}.hero{display:grid;grid-template-columns:1.6fr 1fr;align-items:center;gap:36px;padding:68px 0 44px}h1,h2,p{margin:0}h1{font-size:clamp(3.2rem,10vw,7rem);line-height:.98;letter-spacing:-.075em;margin:12px 0 20px}.role{color:var(--accent);font-weight:700}.intro{max-width:44ch;color:var(--muted);font-size:1.1rem}.monogram{display:grid;place-items:center;aspect-ratio:1.25;background:linear-gradient(145deg,#234342,#142324);border:1px solid #40635d;border-radius:28px;color:var(--accent);font-size:clamp(5rem,15vw,10rem);font-weight:800;line-height:1}.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}section.card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:24px}h2{font-size:1.25rem;margin-bottom:12px}.card p{color:var(--muted)}ul{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0;list-style:none}li{border:1px solid #41605b;border-radius:20px;padding:4px 12px}.button{display:inline-block;margin-top:16px;color:var(--accent);font-weight:650;text-underline-offset:4px}a:focus-visible{outline:2px solid var(--accent);outline-offset:5px}@media(max-width:650px){.hero{grid-template-columns:1fr;padding-top:42px}.monogram{aspect-ratio:2.5}.grid{grid-template-columns:1fr}}
</style>
</head>
<body><main>
<header><span class="mark" aria-hidden="true">R</span><a href="https://github.com/royd3315">GitHub Rodianto ↗</a></header>
<div class="hero"><div><p class="role">Pengembangan back-end</p><h1>Rodianto</h1><p class="intro">Saya sedang mempelajari cara membuat server dan API dengan Node.js dan Express, satu proyek demi satu proyek.</p></div><div class="monogram" aria-hidden="true">R</div></div>
<div class="grid"><section class="card"><h2>Teknologi yang saya pelajari</h2><ul><li>JavaScript</li><li>Node.js</li><li>Express.js</li></ul></section><section class="card"><h2>Proyek freeCodeCamp</h2><p>Aplikasi profil dengan rute Express dan API yang menyajikan data dalam format JSON.</p><a class="button" href="/api/profile">Lihat contoh API →</a></section></div>
</main></body></html>`);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
