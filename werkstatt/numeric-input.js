/* R7-02/03: input parsing only; solver values and limits are unchanged. */
(() => {
 'use strict';
 const clean=text=>String(text).trim().replace(/\s/g,'').replace(/−/g,'-');
 const ambiguous=text=>/^[1-9]\d{0,2}([.,]\d{3})+$/.test(clean(text));
 const parse=text=>{const s=clean(text);return !ambiguous(s)&&/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(s)?Number(s.replace(',','.')):NaN;};
 const format=(value,language='de')=>{let s=String(value);if(ambiguous(s))s+='0';return language==='de'?s.replace('.',','):s;};
 const valid=(key,value,min,max,step)=>Number.isFinite(value)&&value>=min&&value<=max&&(!['Nx','Ny'].includes(key)||Number.isInteger(value));
 const durationToSlider=value=>Math.log(value/.01)/Math.log(3600/.01)*1000;
 const sliderToDuration=value=>Number((.01*Math.pow(3600/.01,Number(value)/1000)).toFixed(2));
 window.WUE_NUMERIC_INPUT={parse,format,ambiguous,valid,durationToSlider,sliderToDuration};
})();
