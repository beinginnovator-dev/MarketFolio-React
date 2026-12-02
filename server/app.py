"""Unofficial yfinance adapter for personal/educational development only."""
from flask import Flask, jsonify, request
from flask_cors import CORS
import yfinance as yf
from datetime import datetime
import os
app=Flask(__name__)
CORS(app,origins=os.getenv('CORS_ORIGINS','http://localhost:5173').split(','))
def ticker(s):
 s=(s or '').strip().upper(); return s if '.' in s else s+'.NS'
@app.get('/api/market/quotes')
def quotes():
 syms=[s.strip().upper() for s in request.args.get('symbols','RELIANCE,TCS,HDFCBANK,ICICIBANK,INFY,ITC,LT,SBIN').split(',') if s.strip()][:500]; out=[]
 for s in syms:
  try:
   info=yf.Ticker(ticker(s)).fast_info; p=info.get('last_price'); prev=info.get('previous_close')
   if p is None: continue
   ch=p-prev if prev else 0
   out.append({'symbol':s,'name':s,'price':round(float(p),2),'change':round(float(ch),2),'changePct':round(float(ch/prev*100),2) if prev else 0})
  except Exception: pass
 return jsonify({'source':'Yahoo Finance via yfinance (unofficial)','live':False,'quotes':out,'asOf':datetime.utcnow().isoformat()+'Z','notice':'Unofficial feed; values may be delayed or unavailable.'})
@app.get('/api/market/candles')
def candles():
 s=request.args.get('symbol','RELIANCE'); interval=request.args.get('interval','1d'); allowed={'1d','1wk','1h','30m','15m'}
 if interval not in allowed: return jsonify({'error':'Unsupported interval'}),400
 try:
  frame=yf.Ticker(ticker(s)).history(period=request.args.get('period','2y'),interval=interval,auto_adjust=False); rows=[]
  for idx,r in frame.iterrows(): rows.append({'time':idx.isoformat(),'open':float(r['Open']),'high':float(r['High']),'low':float(r['Low']),'close':float(r['Close']),'volume':int(r['Volume'])})
  return jsonify({'symbol':s.upper(),'interval':interval,'source':'Yahoo Finance via yfinance (unofficial)','candles':rows,'live':False})
 except Exception as e: return jsonify({'error':'Yahoo Finance request failed','detail':str(e)}),502
if __name__=='__main__': app.run(host='0.0.0.0',port=int(os.getenv('PORT','5000')),debug=False)
