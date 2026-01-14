const REQUIRED_TOURNAMENTS = 10; // Change according to Fortnite rules
const DAYS_LIMIT = 180;

function addDate() {
  const div = document.getElementById("dates");
  const input = document.createElement("input");
  input.type = "date";
  input.className = "date-input";
  div.appendChild(input);
}

function calculate() {
  const inputs = document.querySelectorAll(".date-input");
  const today = new Date();
  let valid = 0;

  inputs.forEach(input => {
    if (!input.value) return;
    const date = new Date(input.value);
    const diffDays = (today - date) / (1000 * 60 * 60 * 24);
    if (diffDays <= DAYS_LIMIT && diffDays >= 0) valid++;
  });

  const result = document.getElementById("result");
  const percentage = Math.min((valid / REQUIRED_TOURNAMENTS) * 100, 100);

  result.innerHTML = `
    <h3 style="color:${valid >= REQUIRED_TOURNAMENTS ? '#22c55e' : '#f87171'};">
      ${valid >= REQUIRED_TOURNAMENTS ? '✅ Eligible' : '❌ Not Eligible'}
    </h3>
    <p>${valid} / ${REQUIRED_TOURNAMENTS} tournaments completed.</p>
    <div style="background:#333; border-radius:10px; margin-top:10px;">
      <div style="width:${percentage}%; background:#22c55e; padding:10px; border-radius:10px; text-align:center;">
        ${Math.floor(percentage)}%
      </div>
    </div>
    <p>${valid >= REQUIRED_TOURNAMENTS ? 'You qualify!' : `You need ${REQUIRED_TOURNAMENTS - valid} more tournaments.`}</p>
  `;
}
