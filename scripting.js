document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");

  const data = [
    { month: "Jan", sales: 120, expenses: 90 },
    { month: "Feb", sales: 180, expenses: 130 },
    { month: "Mar", sales: 150, expenses: 110 },
    { month: "Apr", sales: 200, expenses: 160 }
  ];

  const ctx = document.getElementById("lineChart");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: data.map(v => v.month),
      datasets: [
        {
          label: "Sales",
          data: data.map(d => d.sales),
          borderColor: "blue",
          borderWidth: 2
        },
        {
          label: "Expenses",
          data: data.map(d => d.expenses),
          borderColor: "red",
          borderWidth: 2
        }
      ]
    }
  });
});
