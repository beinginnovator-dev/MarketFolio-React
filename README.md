# Marketfolio React — NSE portfolio workspace

A React + Vite paper-portfolio and educational EMA analysis prototype.

## Run the frontend
```bash
npm install
npm run dev
```

## Optional Yahoo Finance development adapter
```bash
cd server
pip install -r requirements.txt
python app.py
```
Run the frontend separately. Vite proxies `/api` to localhost:5000.

## Stockflix EMA rules preserved
- Long entry (AND): Close > EMA5(Close); EMA5(Close) > EMA10(High); EMA10(Low) > EMA21(Close).
- Long exit: Close < EMA5(Close); EMA5(Close) < EMA10(High).
- Short entry (AND): reverse three-condition stack.
- Short exit: reverse two-condition exit.
- Default timeframe: daily.

## Important data caveat
The adapter uses the unofficial `yfinance` Python package. It is not a Yahoo-supported API or data licence; values may be delayed, incomplete, rate-limited or unavailable. Do not redistribute or use commercially without confirming rights. TradingView embeds are display-only and are not used as a programmatic data source. Obtain a suitable licensed market-data feed before public/commercial use.

This starter is a paper portfolio only: no broker integration, no order placement, and no personalized investment advice. The current watchlist is a starter set, not a complete Nifty 500 constituent feed. Refresh constituents from the official NSE Indices source before production.
