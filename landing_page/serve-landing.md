# Serving the Landing Page

## Quick Start

### Option 1: Using Python (Recommended for Quick Testing)

In the `landing_page` directory, run:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open: `http://localhost:8000`

### Option 2: Using Node.js (http-server)

Install http-server globally:

```bash
npm install -g http-server
```

In the `landing_page` directory, run:

```bash
http-server -p 8000
```

Then open: `http://localhost:8000`

### Option 3: Using VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## Flow

1. **Landing Page** runs on `http://localhost:8000` (or your chosen port)
2. **Main App** runs on `http://localhost:3001` (Next.js dev server)

### To test the complete flow:

1. Start the landing page server (port 8000)
2. Start the main app: `npm run dev` (port 3001)
3. Visit `http://localhost:8000`
4. Sign up or sign in - you'll be redirected to `http://localhost:3001`

## Notes

- The redirect URL is set to `http://localhost:3001` in `script.js`
- User data is stored in `localStorage` with key `eventhive_user`
- For production, update the redirect URL to your production domain
