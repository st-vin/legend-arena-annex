# Legends Arena Annex website

This is the complete standalone source project for the Legends Arena Annex website. It includes the React/TypeScript source, styles, local venue photos and poster, SEO metadata, and the Google Maps directions link. It does not need a backend or API key.

## Windows setup

### 1. Install Node.js and npm

Install the current **Node.js 22 LTS** release (version 22.12 or newer) from [https://nodejs.org/](https://nodejs.org/). npm is included with Node.js.

Close and reopen PowerShell after installation, then confirm both commands work:

```powershell
node --version
npm --version
```

### 2. Extract the ZIP

In File Explorer, right-click `legends-arena-annex-windows-source.zip` and choose **Extract All**. Open PowerShell in the extracted `legends-arena-annex-windows` folder.

If the folder is in Downloads, run:

```powershell
cd "$HOME\Downloads\legends-arena-annex-windows"
```

If you extracted it somewhere else, change the path to that folder. It should contain `package.json`, `index.html`, `src`, and `public`.

### 3. Install dependencies

Run this once from the project folder:

```powershell
npm install
```

This downloads React, Vite, TypeScript, and the icon package listed in `package.json`.

### 4. Start the local website

```powershell
npm run dev
```

Wait for Vite to print a `Local` address, then open **http://localhost:5173/** in a browser. If port 5173 is already in use, Vite prints the alternate port it selected; open that address instead.

Keep the PowerShell window open while using the site. Press **Ctrl+C** in that window to stop the local server.

## Optional checks and production preview

Check the TypeScript source:

```powershell
npm run typecheck
```

Create an optimized production build:

```powershell
npm run build
```

Preview that build locally:

```powershell
npm run preview
```

## Notes

- The venue photographs and poster are stored locally in `public/images`; they do not need to be downloaded at runtime.
- Google Fonts and the directions link to Google Maps need an internet connection.
- The site uses the supplied Google Maps listing for directions. It does not invent a phone number, prices, opening hours, or an online booking service.
- The production build is written to `dist`.
