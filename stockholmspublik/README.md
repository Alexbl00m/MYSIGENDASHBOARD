# Stockholmspublik 1976–2026

Webbsida för besökare: publiken hos AIK, Djurgården och Hammarby, säsong för säsong.

- `index.html` är den färdiga sidan. Den är fristående och kan öppnas direkt eller läggas på valfritt webbhotell.
- `mall.html` är sidans källa: utseende, texter och diagram.
- `data/*.csv` är siffrorna. Ändra här, inte i `index.html`.

## Uppdatera siffrorna

1. Ändra raden i `data/<klubb>_publik.csv` (inga kommatecken i noteringen).
2. Kör `node stockholmspublik/bygg.mjs` från projektets rot.
3. Publicera den nya `index.html`.

2026 bygger på 14 av 15 hemmamatcher. När `matcher` är 15 för alla tre klubbar försvinner
texten om preliminära siffror av sig själv. Uppdatera då också noteringen, som säger "Pågående".
Rubrik, rekord och "Vem drog mest" räknas ur datan. Meriter, derbyn och årskort står som text i `mall.html`.

Länka direkt till en klubb med `#aik`, `#djurgarden` eller `#hammarby`.
