# Novex Projects

A complete Vite + React + TypeScript frontend for the Novex Projects digital studio.

## Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Add brand assets
Put your files here:
- `public/logo.png`
- `public/favicon.png`

The logo is displayed in the header when present. The favicon is linked from `index.html`.

## Configure Discord tickets
Open `src/config.ts` and replace:
```ts
export const DISCORD_TICKET_URL = 'https://discord.gg/ADD-YOUR-INVITE'
```
with your Discord server invite URL that leads users to your ticket-support server/channel.

All “Open ticket” buttons use this URL. Payment details and custom quotes are intentionally handled through Discord tickets; there is no checkout or account system on the website.

## Edit service names and content
The five storefront categories, starting prices, descriptions and detail bullet points are defined near the top of `src/App.tsx` in the `services` array. The products shown after opening a category are defined in `categoryProducts` in the same file. Replace the sample product names (e.g. `Streamer Pack 01`) with your real product names when ready. Individual product prices are intentionally not invented; they are marked as price on request.

## Included
- React + TypeScript + Vite + npm
- Responsive desktop/mobile layout
- RO / EN language switch
- Service cards with starting prices from the supplied price list
- Detail modal for each service
- Discord ticket calls to action
- No login, registration, database or checkout


## Storefront V3
- Navigare separată: Products, Process, About; nu sunt secțiuni lungi într-o singură pagină.
- Click pe categorie deschide un catalog tip modal cu carduri de produse, fiecare cu imagine proprie.
- Click pe produs deschide detaliile produsului și CTA către Discord.
- Adaugă imaginile conform numelor din `public/images/README.txt`.
- Produsele și imaginile lor se configurează în `categoryProducts` din `src/App.tsx`.


## Store categories
The storefront currently contains only Streamer Packs, FiveM Packs, and Custom Website Packs. Category artwork is included in `public/images/`. Custom Panel Packs and Systems & Dashboards have been removed.


## Christmas Edition
This archive includes the NOVEX winter-red seasonal styling, festive snow/sparkle accents,
red-tinted brand assets, responsive seasonal header details, and Christmas browser metadata.
Run `npm install` and `npm run dev` to preview locally.
