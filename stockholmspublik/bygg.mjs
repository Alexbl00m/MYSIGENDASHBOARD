// Bygger index.html av mall.html och data/*.csv. Kör: node stockholmspublik/bygg.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const här = new URL('.', import.meta.url);
const kolumner = ['säsong', 'serie', 'snitt', 'matcher', 'högsta', 'arena', 'kapacitet', 'kapacitet_max', 'notering', 'källa'];
const tal = (v, var_) => {
  if (v === '') return null;
  if (!/^\d+$/.test(v)) throw new Error(`${var_}: "${v}" är inte ett heltal`);
  return +v;
};

const läs = (klubb) => {
  const fil = `data/${klubb}_publik.csv`;
  const [huvud, ...rader] = readFileSync(new URL(fil, här), 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (huvud !== kolumner.join(',')) throw new Error(`${fil}: oväntade kolumner`);
  return rader.map((rad, i) => {
    const plats = `${fil} rad ${i + 2}`;
    const f = rad.split(',');
    if (f.length !== kolumner.length) throw new Error(`${plats}: ${f.length} kolumner i stället för ${kolumner.length} (kommatecken i en notering?)`);
    const r = {
      år: tal(f[0], plats), serie: f[1], snitt: tal(f[2], plats), matcher: tal(f[3], plats), max: tal(f[4], plats),
      arena: f[5], kap: tal(f[6], plats), kapMax: tal(f[7], plats), not: f[8],
    };
    if (r.år !== 1976 + i || r.snitt === null) throw new Error(`${plats}: säsong saknas, ligger i fel ordning eller saknar snitt`);
    return r;
  });
};

const data = { aik: läs('aik'), djurgarden: läs('djurgarden'), hammarby: läs('hammarby') };
if (new Set(Object.values(data).map((d) => d.length)).size !== 1) throw new Error('Klubbarna har olika många säsonger');

// Övriga tabeller: enkla CSV-filer utan kommatecken i fälten
const tabell = (namn, huvudrad, tolka) => {
  const [huvud, ...rader] = readFileSync(new URL(`data/${namn}.csv`, här), 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (huvud !== huvudrad) throw new Error(`${namn}.csv: oväntade kolumner`);
  return rader.map((rad, i) => {
    const f = rad.split(','), plats = `${namn}.csv rad ${i + 2}`;
    if (f.length !== huvudrad.split(',').length) throw new Error(`${plats}: fel antal kolumner`);
    return tolka(f, plats);
  });
};
const klubb = (v, plats) => { if (!(v in data)) throw new Error(`${plats}: okänd klubb "${v}"`); return v; };
for (const [å, k, nivå, pl, not] of tabell('placering', 'säsong,klubb,nivå,placering,notering', (f, p) => [tal(f[0], p), klubb(f[1], p), tal(f[2], p), tal(f[3], p), f[4]])) {
  const r = data[k].find((d) => d.år === å);
  if (!r) throw new Error(`placering.csv: ${k} ${å} saknas i publikdatan`);
  if ((nivå === 1) !== (r.serie === 'Allsvenskan')) throw new Error(`placering.csv: ${k} ${å} har en nivå som inte stämmer med serien ${r.serie}`);
  Object.assign(r, { nivå, pl, plnot: not });
}
for (const [k, d] of Object.entries(data)) for (const r of d) if (!r.pl) throw new Error(`placering.csv: ${k} ${r.år} saknas`);
const extra = {
  derbyn: tabell('derbyn', 'säsong,hemma,borta,hemmamål,bortamål', (f, p) => [tal(f[0], p), klubb(f[1], p), klubb(f[2], p), tal(f[3], p), tal(f[4], p)]),
  titlar: tabell('titlar', 'klubb,titel,år', (f, p) => [klubb(f[0], p), f[1], tal(f[2], p)]),
  europa: tabell('europa', 'klubb,säsong,turnering,nått,nivå,utslagen_av', (f, p) => ({ k: klubb(f[0], p), s: f[1], t: f[2], n: f[3], v: tal(f[4], p), av: f[5] })),
};

const mall = readFileSync(new URL('mall.html', här), 'utf8');
let ut = mall;
for (const [märke, värde] of [['/*DATA*/', data], ['/*EXTRA*/', extra]]) {
  if (!mall.includes(märke)) throw new Error(`mall.html saknar ${märke}`);
  ut = ut.replace(märke, () => JSON.stringify(värde).replace(/</g, '\\u003c'));
}
writeFileSync(new URL('index.html', här), ut);
console.log(`index.html byggd: ${data.aik.length} säsonger per klubb, t.o.m. ${data.aik.at(-1).år}, ${extra.derbyn.length} derbyn, ${extra.europa.length} europasäsonger`);
