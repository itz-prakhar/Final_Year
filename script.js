const inputText = document.getElementById("inputText");
const charCount = document.getElementById("charCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const results = document.getElementById("results");

// live character count
inputText.addEventListener("input", () => {
  charCount.textContent = `${inputText.value.length} characters`;
});

// analyze button click
analyzeBtn.addEventListener("click", () => {
  const text = inputText.value.trim();
  if (text.length < 50) {
    results.innerHTML = `<p style="color:red;">⚠ Please enter at least 50 characters to analyze.</p>`;
    return;
  }

  // Fake analysis result (just demo)
  const aiProbability = Math.floor(Math.random() * 100);
  results.innerHTML = `
    <h4 style="margin-bottom:8px;">Analysis Complete ✅</h4>
    <p><strong>AI Probability:</strong> ${aiProbability}%</p>
    <p><strong>Confidence:</strong> High</p>
  `;
});
