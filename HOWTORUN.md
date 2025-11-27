# 🎯 HOW TO RUN - AllocationJS

## Complete Setup Instructions (Windows PowerShell)

### Prerequisites Check

Before starting, verify you have:

```powershell
# Check Node.js version (need 18+)
node --version
# Should output: v18.x.x or higher

# Check npm version (need 9+)
npm --version
# Should output: 9.x.x or higher
```

**Don't have Node.js?** Download from: https://nodejs.org/ (choose LTS version)

---

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies

```powershell
cd d:\Projects\money-flow-raqeem
npm install
```

**Expected output:**
```
added 547 packages in 2m
```

**If you see errors:**
- Check your internet connection
- Try: `npm cache clean --force` then `npm install` again

---

### Step 2: Start Development Server

```powershell
npm run dev
```

**Expected output:**
```
  VITE v5.0.0  ready in 328 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**The browser should automatically open.** If not, manually navigate to: http://localhost:3000

---

### Step 3: Test the Application

Once the browser opens:

1. **Enter $10,000** in the "Total Revenue" field
2. **Click "💰 Allocate Funds"** button
3. **Watch the animation** - pipeline fills, droplets flow, jars fill
4. **Verify allocation:**
   - Operating: $4,000 (40%)
   - Growth: $2,500 (25%)
   - Emergency: $1,500 (15%)
   - Exposure: $1,000 (10%)
   - Net Profit: $1,000 (10%)

**Success!** 🎉 If you see the above, everything is working correctly.

---

## 🧪 Run Tests

### Run all tests:

```powershell
npm test
```

**Expected output:**
```
PASS  src/utils/calcAllocation.test.js (8.234 s)
PASS  src/components/InputPanel.test.jsx (9.123 s)

Test Suites: 2 passed, 2 total
Tests:       24 passed, 24 total
Snapshots:   0 total
Time:        10.456 s
```

### Run tests with coverage:

```powershell
npm test -- --coverage
```

**Expected coverage:**
- Statements: 70%+
- Branches: 70%+
- Functions: 70%+
- Lines: 70%+

---

## 📦 Build for Production

### Create optimized production build:

```powershell
npm run build
```

**Expected output:**
```
vite v5.0.0 building for production...
✓ 547 modules transformed.
dist/index.html                   0.46 kB │ gzip:  0.30 kB
dist/assets/index-abc123.css     12.34 kB │ gzip:  3.21 kB
dist/assets/index-def456.js     178.92 kB │ gzip: 61.43 kB
✓ built in 2.45s
```

**Build output location:** `d:\Projects\money-flow-raqeem\dist\`

### Preview production build locally:

```powershell
npm run preview
```

Navigate to: http://localhost:4173

---

## 🎨 Customization Examples

### Change Allocation Percentages

**File:** `src\utils\calcAllocation.js`

```javascript
export const ALLOCATION_CONFIG = {
  OPERATING: {
    basePercent: 50,  // Changed from 40% to 50%
    // ... rest stays same
  },
  GROWTH: {
    basePercent: 20,  // Changed from 25% to 20%
    // ... rest stays same
  },
  // Must sum to 100%
};
```

**After editing:** Save file, browser auto-reloads (Hot Module Replacement)

---

### Change Jar Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  jar: {
    operating: '#0099ff',   // Changed to brighter blue
    growth: '#33ff66',      // Changed to lighter green
    // ... etc
  }
}
```

**After editing:** Save file, browser auto-reloads

---

## 🔧 Common PowerShell Commands

| Task | Command |
|------|---------|
| Navigate to project | `cd d:\Projects\money-flow-raqeem` |
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Stop dev server | `Ctrl + C` (in terminal) |
| Run tests | `npm test` |
| Build production | `npm run build` |
| Preview build | `npm run preview` |
| Check for errors | `npm run lint` |
| Clear npm cache | `npm cache clean --force` |
| Delete node_modules | `Remove-Item -Recurse -Force node_modules` |

---

## 🐛 Troubleshooting

### Problem: Port 3000 already in use

**Error message:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution 1:** Kill process on port 3000
```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
npm run dev
```

**Solution 2:** Use different port
```powershell
npm run dev -- --port 3001
```

---

### Problem: npm install fails with network error

**Error message:**
```
npm ERR! network request to https://registry.npmjs.org/... failed
```

**Solution:**
```powershell
# Check internet connection, then:
npm cache clean --force
npm config set registry https://registry.npmjs.org/
npm install
```

---

### Problem: Animations are choppy/slow

**Possible causes:**
- Browser hardware acceleration disabled
- Too many browser tabs open
- Outdated graphics drivers

**Solution:**
1. Close unnecessary browser tabs
2. Enable hardware acceleration:
   - Chrome: Settings > System > Use hardware acceleration when available
   - Edge: Settings > System > Use hardware acceleration when available
3. Update graphics drivers

---

### Problem: Tests fail to run

**Error message:**
```
Cannot find module '@testing-library/react'
```

**Solution:**
```powershell
# Reinstall test dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom
npm test
```

---

### Problem: Tailwind classes not working

**Symptoms:** Page loads but styling is broken/missing

**Solution:**
```powershell
# Restart dev server
# Press Ctrl+C to stop, then:
npm run dev
```

If still broken:
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules, .vite
npm install
npm run dev
```

---

## 📊 Verify Installation

Run this PowerShell script to check everything:

```powershell
# Check Node.js
Write-Host "Node version: $(node --version)" -ForegroundColor Green

# Check npm
Write-Host "npm version: $(npm --version)" -ForegroundColor Green

# Check if node_modules exists
if (Test-Path "node_modules") {
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Run 'npm install' first" -ForegroundColor Red
}

# Check if build files exist
if (Test-Path "dist") {
    Write-Host "✓ Production build exists" -ForegroundColor Green
} else {
    Write-Host "○ No production build (run 'npm run build')" -ForegroundColor Yellow
}
```

---

## 🌐 Deploy to Production

### Option 1: Netlify (Recommended)

```powershell
# Install Netlify CLI globally
npm install -g netlify-cli

# Build project
npm run build

# Deploy to Netlify
netlify deploy --prod --dir=dist

# Follow prompts to connect to your Netlify account
```

**URL will be:** `https://your-site-name.netlify.app`

---

### Option 2: Vercel

```powershell
# Install Vercel CLI globally
npm install -g vercel

# Deploy (will auto-detect Vite)
vercel --prod
```

**URL will be:** `https://your-site.vercel.app`

---

### Option 3: Manual Upload

1. Run `npm run build`
2. Upload contents of `dist\` folder to your web host
3. Ensure server serves `index.html` for all routes (SPA)

**Example nginx config:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

---

## 📱 Test on Mobile (Local Network)

To test on your phone/tablet on the same WiFi:

```powershell
# Start dev server with network access
npm run dev -- --host
```

**Output will show:**
```
➜  Local:   http://localhost:3000/
➜  Network: http://192.168.1.100:3000/
```

Open the Network URL on your mobile device.

---

## 🎓 Learning Resources

### Understanding the Code

1. **Start here:** `src\App.jsx` - Main application logic
2. **Allocation logic:** `src\utils\calcAllocation.js` - Pure functions
3. **Components:** `src\components\` - Reusable UI pieces
4. **Animations:** `src\components\PipelineCanvas.jsx` - GSAP animations
5. **Tests:** `src\utils\calcAllocation.test.js` - Unit test examples

### Tech Stack Documentation

- **React:** https://react.dev/learn
- **Vite:** https://vitejs.dev/guide/
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/
- **GSAP:** https://greensock.com/docs/

---

## 📋 Project Checklist

Before deploying to production:

- [ ] All tests pass: `npm test`
- [ ] No console errors in browser DevTools
- [ ] Animations smooth at 60 FPS
- [ ] Responsive on mobile (test with DevTools device toolbar)
- [ ] Accessible with keyboard navigation
- [ ] Lighthouse score 90+ (Performance, Accessibility, Best Practices)
- [ ] Build succeeds: `npm run build`
- [ ] Preview build works: `npm run preview`

---

## 🎉 Success Indicators

**You're ready to use AllocationJS when:**

✅ Development server starts without errors  
✅ Browser opens to http://localhost:3000  
✅ You can enter an amount and click "Allocate Funds"  
✅ Pipeline animation plays smoothly  
✅ All 5 jars fill with correct percentages  
✅ Breakdown table shows accurate calculations  
✅ Tests pass with 70%+ coverage  
✅ Production build completes successfully  

---

## 💡 Pro Tips

1. **Keep terminal open** while developing - you'll see live reload messages
2. **Use browser DevTools** (F12) to inspect elements and debug
3. **Modify one file at a time** and test immediately
4. **Read component comments** - they explain the purpose of each part
5. **Start with calcAllocation.js** if you want to understand the math
6. **Run tests after changes** to catch regressions early

---

## 📞 Get Help

If you're stuck:

1. Check this document again carefully
2. Read [QUICKSTART.md](QUICKSTART.md) for more details
3. Read full [README.md](README.md) for comprehensive docs
4. Check browser console for error messages (F12 > Console tab)
5. Try deleting `node_modules` and running `npm install` again

---

**You're all set! Happy allocating! 💰✨**

Last updated: 2025-01-27
