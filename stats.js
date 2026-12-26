function summarize(text) {
  const parts = text.trim().split(/\s*,\s*|\s+/);
  if (parts.length > 500 || parts.some(s => !/^\d{1,9}(\.\d{1,2})?$/.test(s))) {
    throw new Error("Use 1–500 nonnegative amounts with up to nine digits and two decimals.");
  }
  const values = parts.map(Number).sort((a,b)=>a-b);
  const count = values.length;
  const mid = Math.floor(count/2);
  const median = count % 2 ? values[mid] : (values[mid-1]+values[mid])/2;
  const total = values.reduce((sum,v)=>sum+Math.round(v*100),0)/100;
  const mean = total/count;
  const bands = [0,0,0,0];
  for (const value of values) bands[Math.min(3,Math.floor(value/25000))]++;
  return {count,mean,median,bands,total};
}

if (typeof module !== "undefined") module.exports = summarize;
else {
  const money = new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"});
  const output = document.querySelector("#output");
  const error = document.querySelector("#error");
  function show() {
    error.textContent = "";
    output.replaceChildren();
    try {
      const {count,mean,median,bands,total} = summarize(document.querySelector("#values").value);
      output.innerHTML = '<dl><dt>Entries</dt><dd>'+count+'</dd><dt>Mean</dt><dd>'+
        money.format(mean)+'</dd><dt>Median</dt><dd>'+money.format(median)+'</dd><dt>Monthly total</dt><dd>'+money.format(total)+'</dd></dl>';
      const labels = ["<25k","25–<50k","50–<75k","75k+"];
      bands.forEach((n,i)=>{
        const row = document.createElement("div");
        row.className = "row";
        const bar = document.createElement("meter");
        bar.max = count;
        bar.value = n;
        bar.setAttribute("aria-label",labels[i]);
        row.append(labels[i],bar,String(n));
        output.append(row);
      });
    } catch (e) { error.textContent = e.message; }
  }
  document.querySelector("form").onsubmit = event => { event.preventDefault(); show(); };
  show();
}
