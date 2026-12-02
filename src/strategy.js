// Transcribed Stockflix EMA rules: EMA5(Close), EMA10(High), EMA10(Low), EMA21(Close).
export const STRATEGY_DESCRIPTION = {
 entry: ['Close > EMA5(Close)', 'EMA5(Close) > EMA10(High)', 'EMA10(Low) > EMA21(Close)'],
 exit: ['Close < EMA5(Close)', 'EMA5(Close) < EMA10(High)'],
 shortEntry: ['Close < EMA5(Close)', 'EMA5(Close) < EMA10(High)', 'EMA10(Low) < EMA21(Close)'],
 shortExit: ['Close > EMA5(Close)', 'EMA5(Close) > EMA10(High)']
};
export function ema(values, period) { const k=2/(period+1); let v=null; return values.map(x=>{v=v===null?x:x*k+v*(1-k);return v;}); }
export function evaluateEmaStrategy(candles=[]) {
 if(candles.length<25) return {signal:'INSUFFICIENT DATA',reason:'At least 25 daily candles are required.'};
 const close=candles.map(x=>Number(x.close)), high=candles.map(x=>Number(x.high)), low=candles.map(x=>Number(x.low));
 const c5=ema(close,5), h10=ema(high,10), l10=ema(low,10), c21=ema(close,21), i=close.length-1;
 const long=close[i]>c5[i]&&c5[i]>h10[i]&&l10[i]>c21[i];
 const short=close[i]<c5[i]&&c5[i]<h10[i]&&l10[i]<c21[i];
 const exitLong=close[i]<c5[i]&&c5[i]<h10[i];
 const exitShort=close[i]>c5[i]&&c5[i]>h10[i];
 return {signal:long?'LONG ENTRY':short?'SHORT ENTRY':exitLong?'LONG EXIT':exitShort?'SHORT EXIT':'NO SIGNAL',close:close[i],ema5:c5[i],ema10High:h10[i],ema10Low:l10[i],ema21:c21[i],asOf:candles[i].time};
}
