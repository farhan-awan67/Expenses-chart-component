const data = [
  { day: "mon", amount: 17.45 },
  { day: "tue", amount: 34.91 },
  { day: "wed", amount: 52.36 },
  { day: "thu", amount: 31.07 },
  { day: "fri", amount: 23.39 },
  { day: "sat", amount: 43.28 },
  { day: "sun", amount: 25.48 },
];

// Find the max amount
const maxAmount = Math.max(...data.map((item) => item.amount));

const barContainer = document.querySelector(".bars-container");

data.forEach((item) => {
  // Create bar
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = `${(item.amount / maxAmount) * 100}%`;

  // Create tooltip
  const tooltip = document.createElement("div");
  tooltip.className = "amount";
  tooltip.innerText = `$${item.amount}`;

  // Animate tooltip on hover
  bar.addEventListener("mouseenter", () => {
    let current = 0;
    const increment = item.amount / 50; // adjust speed
    const interval = setInterval(() => {
      current += increment;
      if (current >= item.amount) {
        current = item.amount;
        clearInterval(interval);
      }
      tooltip.innerText = `$${current.toFixed(2)}`;
    }, 10); // 10ms per increment
  });

  // Reset to 0 on mouse leave
  bar.addEventListener("mouseleave", () => {
    tooltip.innerText = "$0";
  });

  // Append tooltip to bar
  bar.appendChild(tooltip);

  // Append bar to container
  barContainer.appendChild(bar);
});
