const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function analyzeText(text) {
  if (!text) {
    return {
      chars: 0,
      chars_no_spaces: 0,
      words: 0,
      lines: 0,
      uniqueWords: 0,
      frequencies: [],
      avgWordLength: 0,
      readingTimeMinutes: 0
    };
  }
  const chars = text.length;
  const chars_no_spaces = text.replace(/\s+/g, '').length;
  const lines = text.split(/\r\n|\r|\n/).length;

  // Unicode-aware word matching (letters, numbers, apostrophes)
  const wordsArray = text.match(/\b[\p{L}\p{N}']+\b/gu) || [];
  const words = wordsArray.length;
  const normalized = wordsArray.map(w => w.toLowerCase());

  const freqMap = {};
  normalized.forEach(w => { freqMap[w] = (freqMap[w] || 0) + 1; });

  const frequencies = Object.entries(freqMap)
    .sort((a,b) => b[1] - a[1])
    .map(([word,count]) => ({ word, count }))
    .slice(0, 50);

  const uniqueWords = Object.keys(freqMap).length;
  const avgWordLength = words ? (normalized.reduce((s,w)=>s + w.length, 0) / words) : 0;
  const readingTimeMinutes = Math.round((words / 200) * 100) / 100; // 200 wpm

  return { chars, chars_no_spaces, words, lines, uniqueWords, frequencies, avgWordLength, readingTimeMinutes };
}

app.post('/api/count', (req, res) => {
  const text = req.body.text || '';
  const result = analyzeText(text);
  res.json(result);
});

// Fallback to frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Word Count Analyser listening on port ${PORT}`));