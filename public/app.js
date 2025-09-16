const textEl = document.getElementById('text');
const analyzeBtn = document.getElementById('analyze');
const clearBtn = document.getElementById('clear');
const resultsSec = document.getElementById('results');
const summaryEl = document.getElementById('summary');
const freqEl = document.getElementById('freq');

analyzeBtn.addEventListener('click', async () => {
  const text = textEl.value;
  if (!text.trim()) return alert('Paste some text first.');
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = 'Analyzing...';
  try {
    const res = await fetch('/api/count', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const data = await res.json();
    resultsSec.classList.remove('hidden');
    summaryEl.innerHTML = `
      <p><strong>Characters (incl spaces):</strong> ${data.chars}</p>
      <p><strong>Characters (no spaces):</strong> ${data.chars_no_spaces}</p>
      <p><strong>Words:</strong> ${data.words}</p>
      <p><strong>Lines:</strong> ${data.lines}</p>
      <p><strong>Unique words:</strong> ${data.uniqueWords}</p>
      <p><strong>Avg. word length:</strong> ${data.avgWordLength.toFixed(2)}</p>
      <p><strong>Estimated reading time:</strong> ${data.readingTimeMinutes} minutes</p>
    `;
    freqEl.innerHTML = '';
    (data.frequencies || []).slice(0, 20).forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.word} — ${item.count}`;
      freqEl.appendChild(li);
    });
  } catch (e) {
    alert('Error: ' + e.message);
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = 'Analyze';
  }
});

clearBtn.addEventListener('click', () => {
  textEl.value = '';
  resultsSec.classList.add('hidden');
  summaryEl.innerHTML = '';
  freqEl.innerHTML = '';
});