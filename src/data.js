export async function getQuotes(symbols) {
 try { const r=await fetch('/api/market/quotes?symbols='+encodeURIComponent(symbols.join(','))); if(!r.ok) throw new Error('API '+r.status); const d=await r.json(); return {quotes:d.quotes||[],source:d.source||'Yahoo Finance adapter (unofficial)',live:false,notice:d.notice}; }
 catch(e) { return {quotes:[],source:'Feed unavailable — start the API server',live:false,error:String(e)}; }
}
export async function getCandles(symbol,interval='1d',period='2y') {
 const r=await fetch('/api/market/candles?symbol='+encodeURIComponent(symbol)+'&interval='+interval+'&period='+period); if(!r.ok) throw new Error('Candle API unavailable'); return r.json();
}
