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

const json = JSON.stringify(data).replace(/</g, '\\u003c');
const mall = readFileSync(new URL('mall.html', här), 'utf8');
if (!mall.includes('/*DATA*/')) throw new Error('mall.html saknar /*DATA*/');
writeFileSync(new URL('index.html', här), mall.replace('/*DATA*/', () => json));
console.log(`index.html byggd: ${data.aik.length} säsonger per klubb, t.o.m. ${data.aik.at(-1).år}`);
