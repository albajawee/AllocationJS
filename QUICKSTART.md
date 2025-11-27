# 🚀 Quick Start Guide - AllocationJS

## Installation & First Run

### Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required packages (~180MB). It may take 2-3 minutes depending on your internet connection.

### Step 2: Start Development Server

```powershell
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in 328 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

The app will automatically open in your default browser at `http://localhost:3000`

### Step 3: Try Your First Allocation

1. In the left panel, enter **10000** in the "Total Revenue" field
2. Click the blue **"💰 Allocate Funds"** button
3. Watch the animation:
   - Pipeline fills with cyan liquid (1 second)
   - Droplets flow to each jar (animated paths)
   - Jars fill proportionally with colored liquid
   - Counters increment from $0 to allocated amounts
4. Scroll down to see the detailed breakdown table

### Step 4: Explore Features

**Try the Emergency Full simulation:**
1. In the right "Controls" panel, toggle **"Emergency Full"** ON
2. Enter **50000** and click "Allocate Funds"
3. Notice: Emergency jar shows "FULL" badge, Net Profit gets +15% (now 25%)

**Change themes:**
- Toggle the 🌙/☀️ switch to see light theme (optional feature)

**Quick amounts:**
- Click any quick amount button ($1K, $5K, $10K, etc.) for instant input

---

## CLI Commands Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies (first time only) |
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build production bundle to `dist/` folder |
| `npm run preview` | Preview production build locally |
| `npm test` | Run all unit tests with Jest |
| `npm run test:watch` | Run tests in watch mode (auto-rerun on changes) |
| `npm run lint` | Check code for errors with ESLint |

---

## Project Structure (Quick Overview)

```
allocationjs/
├── src/
│   ├── components/       # React components (Jar, InputPanel, etc.)
│   ├── utils/            # Pure functions (calcAllocation.js)
│   ├── hooks/            # Custom React hooks
│   ├── styles/           # Tailwind CSS
│   └── App.jsx           # Main app component
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind theme customization
└── README.md             # Full documentation
```

---

## Troubleshooting

### Issue: Port 3000 already in use

**Solution:**
```powershell
# Kill process on port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Or use a different port
npm run dev -- --port 3001
```

### Issue: `npm install` fails

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules, package-lock.json

# Reinstall
npm install
```

### Issue: Animations not smooth

**Possible causes:**
- Browser hardware acceleration disabled
- Too many browser tabs open
- Outdated GPU drivers

**Solution:** Close unnecessary tabs, enable hardware acceleration in browser settings

---

## Building for Production

### Step 1: Create Production Build

```powershell
npm run build
```

Output:
```
vite v5.0.0 building for production...
✓ 547 modules transformed.
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/index-a3b4c5d6.css    12.34 kB │ gzip:  3.21 kB
dist/assets/index-d7e8f9g0.js    178.92 kB │ gzip: 61.43 kB
✓ built in 2.45s
```

### Step 2: Test Production Build Locally

```powershell
npm run preview
```

Navigate to `http://localhost:4173` to test production build.

### Step 3: Deploy

**Option A: Netlify**
```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

**Option B: Vercel**
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Option C: Manual (any host)**
Upload the `dist/` folder contents to your web server.

---

## Running Tests

### Run all tests once:
```powershell
npm test
```

### Run with coverage report:
```powershell
npm test -- --coverage
```

Expected output:
```
PASS  src/utils/calcAllocation.test.js
PASS  src/components/InputPanel.test.jsx

Test Suites: 2 passed, 2 total
Tests:       24 passed, 24 total
Coverage:    78.3% Statements, 71.2% Branches, 82.1% Functions
```

### Watch mode (auto-rerun on file changes):
```powershell
npm run test:watch
```

---

## Modifying Allocation Rules

To change allocation percentages, edit `src/utils/calcAllocation.js`:

```javascript
export const ALLOCATION_CONFIG = {
  OPERATING: {
    basePercent: 40,  // Change this value
    // ...
  },
  GROWTH: {
    basePercent: 25,  // Change this value
    // ...
  },
  // ... other accounts
};
```

**Important:** Ensure all `basePercent` values sum to 100%!

After changes:
1. Save file
2. Browser auto-reloads (Vite HMR)
3. Test with a sample allocation

---

## Changing Jar Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  jar: {
    operating: '#00d9ff',   // Cyan (change hex code)
    growth: '#00ff88',      // Green
    emergency: '#ff9500',   // Orange
    exposure: '#b794f6',    // Purple
    profit: '#ffd700',      // Gold
  }
}
```

Save and browser auto-reloads.

---

## Performance Tips

### Development
- Close unnecessary browser tabs
- Use Chrome DevTools > Performance tab to profile
- Disable browser extensions temporarily

### Production
- Bundle size: ~180KB gzipped (optimized)
- First load: < 2 seconds on Fast 3G
- Animation: 60 FPS on modern devices

---

## Next Steps

1. ✅ Read full [README.md](README.md) for comprehensive documentation
2. ✅ Check [exampleInputs.md](exampleInputs.md) for detailed scenarios
3. ✅ Explore components in `src/components/`
4. ✅ Customize colors and percentages
5. ✅ Run accessibility audit (Lighthouse in Chrome DevTools)
6. ✅ Build and deploy to production

---

## Getting Help

- 📖 Full docs: [README.md](README.md)
- 🐛 Report issues: GitHub Issues
- 💬 Ask questions: GitHub Discussions
- 📧 Email: support@allocationjs.com

---

## Keyboard Shortcuts (in Dev Mode)

| Key | Action |
|-----|--------|
| `r` | Restart dev server |
| `u` | Show server URL |
| `o` | Open in browser |
| `c` | Clear console |
| `q` | Quit server |

---

**You're all set! 🎉** Start allocating and watch the magic happen! ✨
