document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const templateSelect = document.getElementById('templateSelect');
  const toneSlider = document.getElementById('toneSlider');
  const toneLabel = document.getElementById('toneLabel');
  const promptInput = document.getElementById('promptInput');
  const errorMsg = document.getElementById('errorMsg');
  const outputContent = document.getElementById('outputContent');
  const copyBtn = document.getElementById('copyBtn');
  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');
  const toast = document.getElementById('toast');
  const btnText = document.querySelector('.btn-text');
  const loader = document.querySelector('.loader');

  // Load history on mount
  let historyData = JSON.parse(localStorage.getItem('copyHistory')) || [];
  renderHistory();

  toneSlider.addEventListener('input', (e) => {
    toneLabel.textContent = getToneString(e.target.value);
  });

  generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    const template = templateSelect.value;
    const tone = getToneString(toneSlider.value);

    if (!prompt) {
      showError('Please describe your product.');
      return;
    }

    setLoading(true);
    hideError();

    try {
      const response = await fetch('/api/generate-copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, template, tone })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate copy');
      }

      displayOutput(data.copy);
      addToHistory(template, prompt, data.copy);
      copyBtn.disabled = false;
      
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  });

  copyBtn.addEventListener('click', () => {
    const textToCopy = outputContent.innerText;
    navigator.clipboard.writeText(textToCopy);
    showToast();
  });

  clearHistoryBtn.addEventListener('click', () => {
    historyData = [];
    localStorage.removeItem('copyHistory');
    renderHistory();
  });

  function getToneString(value) {
    if (value < 33) return 'Professional';
    if (value < 66) return 'Witty';
    return 'Aggressive';
  }

  function displayOutput(text) {
    outputContent.innerHTML = `<p>${text.replace(/\n/g, '<br>')}</p>`;
  }

  function addToHistory(template, prompt, copy) {
    const newItem = {
      id: Date.now(),
      template,
      prompt,
      copy,
      date: new Date().toLocaleDateString()
    };
    historyData.unshift(newItem);
    localStorage.setItem('copyHistory', JSON.stringify(historyData));
    renderHistory();
  }

  function renderHistory() {
    historyList.innerHTML = '';
    if (historyData.length === 0) {
      historyList.innerHTML = '<p style="color: #94a3b8; font-size: 0.9rem;">No history yet.</p>';
      return;
    }

    historyData.forEach(item => {
      const div = document.createElement('div');
      div.className = 'history-item';
      
      const title = document.createElement('div');
      title.className = 'history-item-title';
      title.textContent = item.template.replace('_', ' ');

      const preview = document.createElement('div');
      preview.className = 'history-item-preview';
      preview.textContent = item.copy;

      div.appendChild(title);
      div.appendChild(preview);

      div.addEventListener('click', () => {
        displayOutput(item.copy);
        copyBtn.disabled = false;
        templateSelect.value = item.template;
        promptInput.value = item.prompt;
      });

      historyList.appendChild(div);
    });
  }

  function setLoading(isLoading) {
    if (isLoading) {
      generateBtn.disabled = true;
      btnText.classList.add('hidden');
      loader.classList.remove('hidden');
    } else {
      generateBtn.disabled = false;
      btnText.classList.remove('hidden');
      loader.classList.add('hidden');
    }
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
  }

  function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.add('hidden');
  }

  let toastTimeout;
  function showToast() {
    clearTimeout(toastTimeout);
    toast.classList.remove('hidden');
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2000);
  }
});
