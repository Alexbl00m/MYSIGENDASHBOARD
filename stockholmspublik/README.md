# Stockholmspublik 1976–2026

Webbsida för besökare: AIK, Djurgården och Hammarby jämförda. Publik, tabellplaceringar, titlar, derbyn och Europaspel.

- `index.html` är den färdiga sidan. Den är fristående och kan öppnas direkt eller läggas på valfritt webbhotell.
- `mall.html` är sidans källa: utseende, texter och diagram.
- `data/*.csv` är siffrorna. Ändra här, inte i `index.html`. Inga kommatecken i fälten.

| Fil | Innehåll | Källa |
|---|---|---|
| `<klubb>_publik.csv` | Publik per säsong | Publikligan, AIK Fotboll, Fotbolldirekt |
| `placering.csv` | Nivå (1 = Allsvenskan, 2 = nivån under) och tabellplacering per säsong | Wikipedia, en artikel per säsong |
| `derbyn.csv` | Alla allsvenska Stockholmsderbyn sedan 1976 | Wikipedia, kontrollerat mot Hurbra |
| `titlar.csv` | SM-guld och segrar i Svenska cupen, med finalåret | Wikipedia |
| `europa.csv` | Säsonger i UEFA:s cuper och Mässcupen. `nivå` 1–9 styr stapelhöjden, 9 = semifinal | Wikipedia |

## Ny säsong

1. Lägg till en rad per klubb i `<klubb>_publik.csv` och `placering.csv`, sex rader i `derbyn.csv` och eventuella rader i `titlar.csv` och `europa.csv`.
2. Uppdatera i `mall.html`: `HISTORIA` (allsvenska säsonger och maratonpoäng), maratontabellen, årskorten och `DOM`, texterna som sammanfattar varje period. De skrivs för hand, så kontrollera att de fortfarande stämmer.
3. Kör `node stockholmspublik/bygg.mjs` från projektets rot. Bygget stoppar om något saknas eller om nivå och serie inte stämmer överens.
4. Publicera den nya `index.html`.

Så länge `matcher` är under 15 visas säsongens siffror som preliminära.

Länka direkt till en klubb med `#aik`, `#djurgarden` eller `#hammarby`.
