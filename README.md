# Gazin Daily - Company Tracker Dashboard

A mobile-friendly daily tracker for monitoring companies and their metrics.

## Features
- Real-time stock prices for public companies
- Valuation tracking for private companies
- Consolidated news from multiple sources
- Analytics dashboard with key metrics
- Auto-refresh capability
- Fully responsive mobile design

## Companies Tracked
1. **Triumph Financial** (TFIN) - Public
2. **Addi** - Private (Series C)
3. **Amazon** (AMZN) - Public
4. **Google/Alphabet** (GOOGL) - Public

## Deploying to Vercel

### Method 1: Drag & Drop (Easiest)
1. Go to https://vercel.com/new
2. Drag and drop this entire folder onto the page
3. Click "Deploy"
4. Your site will be live at: `your-project-name.vercel.app`

### Method 2: Via GitHub
1. Create a new GitHub repository
2. Upload all files from this folder
3. Go to https://vercel.com/new
4. Click "Import Project"
5. Select your GitHub repository
6. Click "Deploy"

### Method 3: Vercel CLI
```bash
npm i -g vercel
cd gazin-daily-deploy
vercel
```

## Configuration
The project includes:
- `index.html` - Main dashboard file
- `vercel.json` - Vercel deployment configuration

## Customization
To add real data sources:
1. Integrate stock price APIs (Alpha Vantage, Yahoo Finance)
2. Add news aggregation APIs (NewsAPI, Google News)
3. Set up automated data refresh
4. Add backend for data caching

## Auto-Refresh
Currently configured to refresh every 5 minutes. Adjust in the JavaScript section:
```javascript
setInterval(updateDashboard, 5 * 60 * 1000); // 5 minutes
```

## Support
For issues or questions, contact the development team.

---
Built with ❤️ for daily company monitoring
