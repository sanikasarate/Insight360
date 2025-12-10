// Dummy Data
const data = [
  { CustomerID: 1, Recency: 10, Frequency: 5, Monetary: 500 },
  { CustomerID: 2, Recency: 5, Frequency: 8, Monetary: 1200 },
  { CustomerID: 3, Recency: 20, Frequency: 2, Monetary: 300 },
  { CustomerID: 4, Recency: 15, Frequency: 6, Monetary: 800 }
];

// Customer Segments based on Monetary
data.forEach(d => {
  if (d.Monetary >= 1000) d.Segment = "Platinum";
  else if (d.Monetary >= 700) d.Segment = "Gold";
  else if (d.Monetary >= 400) d.Segment = "Silver";
  else d.Segment = "Bronze";
});

// --- Functions to display ---
function showKPIs() {
  document.getElementById("revenue-chart").classList.add("hidden");
  document.getElementById("rfm-chart").classList.add("hidden");
  document.getElementById("segments-chart").classList.add("hidden");

  const kpis = document.getElementById("kpis");
  kpis.innerHTML = "";

  const totalRevenue = data.reduce((a,b) => a + b.Monetary, 0);
  const avgFrequency = (data.reduce((a,b) => a + b.Frequency,0)/data.length).toFixed(2);
  const avgRecency = (data.reduce((a,b) => a + b.Recency,0)/data.length).toFixed(2);

  const kpiItems = [
    { title: "Total Revenue", value: `$${totalRevenue}` },
    { title: "Average Frequency", value: avgFrequency },
    { title: "Average Recency", value: avgRecency }
  ];

  kpiItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "bg-white p-4 rounded-lg shadow-lg text-center animate-fade-in";
    div.innerHTML = `<p class="text-lg font-bold">${item.value}</p><p>${item.title}</p>`;
    kpis.appendChild(div);
  });
}

// Revenue Chart
function showRevenue() {
  document.getElementById("kpis").innerHTML = "";
  document.getElementById("revenue-chart").classList.remove("hidden");
  document.getElementById("rfm-chart").classList.add("hidden");
  document.getElementById("segments-chart").classList.add("hidden");

  const trace = {
    x: data.map(d => `Customer ${d.CustomerID}`),
    y: data.map(d => d.Monetary),
    type: 'bar',
    marker: { color: 'blue' }
  };
  Plotly.newPlot('revenue-chart', [trace], { title: "Revenue by Customer" });
}

// RFM Chart
function showRFM() {
  document.getElementById("kpis").innerHTML = "";
  document.getElementById("revenue-chart").classList.add("hidden");
  document.getElementById("rfm-chart").classList.remove("hidden");
  document.getElementById("segments-chart").classList.add("hidden");

  const trace1 = { x: data.map(d => `Customer ${d.CustomerID}`), y: data.map(d => d.Recency), type: 'bar', name: 'Recency' };
  const trace2 = { x: data.map(d => `Customer ${d.CustomerID}`), y: data.map(d => d.Frequency), type: 'bar', name: 'Frequency' };
  const trace3 = { x: data.map(d => `Customer ${d.CustomerID}`), y: data.map(d => d.Monetary), type: 'bar', name: 'Monetary' };

  Plotly.newPlot('rfm-chart', [trace1, trace2, trace3], { barmode: 'group', title: "RFM Segmentation" });
}

// Customer Segments Pie Chart
function showSegments() {
  document.getElementById("kpis").innerHTML = "";
  document.getElementById("revenue-chart").classList.add("hidden");
  document.getElementById("rfm-chart").classList.add("hidden");
  document.getElementById("segments-chart").classList.remove("hidden");

  const segments = ["Platinum","Gold","Silver","Bronze"];
  const counts = segments.map(s => data.filter(d => d.Segment === s).length);

  const trace = {
    labels: segments,
    values: counts,
    type: 'pie'
  };

  Plotly.newPlot('segments-chart', [trace], { title: "Customer Segments" });
}

// --- Initial Load ---
showKPIs();
