// DEMO MODE — Stable for presentation

const board = document.getElementById("leaderboard");
const form = document.getElementById("wasteForm");

let demoData = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const unit = document.getElementById("unit").value;
  const wet = +document.getElementById("wet").value;
  const dry = +document.getElementById("dry").value;
  const plastic = +document.getElementById("plastic").value;

  const score = (wet * 1) + (dry * 0.7) + (plastic * 1.5);

  demoData.push({ unit, score });
  render();

  form.reset();
});

function render() {
  board.innerHTML = "";
  demoData
    .sort((a, b) => b.score - a.score)
    .forEach(d => {
      const status = d.score > 4 ? "high" : d.score > 2 ? "medium" : "low";
      board.innerHTML += `
        <tr>
          <td>${d.unit}</td>
          <td>${d.score.toFixed(2)}</td>
          <td class="status-${status}">${status}</td>
        </tr>`;
    });
}