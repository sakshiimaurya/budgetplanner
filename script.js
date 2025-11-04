// Startup Budget Planner - script.js
(function () {
  const inputs = {
    rent: document.getElementById('rent'),
    equipment: document.getElementById('equipment'),
    marketing: document.getElementById('marketing'),
    salaries: document.getElementById('salaries'),
    misc: document.getElementById('misc'),
  };

  const calcBtn = document.getElementById('calculate');
  const resetBtn = document.getElementById('reset');
  const resultSection = document.getElementById('result');
  const totalEl = document.getElementById('total');
  const tipEl = document.getElementById('tip');
  const resultTitleEl = document.getElementById('result-title');
  const periodNoteEl = document.getElementById('period-note');
  const monthlyBtn = document.getElementById('monthly-btn');
  const annualBtn = document.getElementById('annual-btn');

  let currentPeriod = 'monthly'; // 'monthly' or 'annual'

  const numberFmt = new Intl.NumberFormat(undefined, { style: 'currency', currency: guessCurrency() });

  const tips = [
    'Keep your fixed costs low in the early stages.',
    'Validate your product with real users before scaling.',
    'Build a 3–6 month runway for unexpected expenses.',
    'Track every expense to avoid budget creep.',
    'Outsource non-core tasks to save on salaries early.',
    'Negotiate longer payment terms with vendors.',
    'Start with an MVP to reduce upfront costs.',
    'Reinvest early profits into growth, not perks.',
    'Set aside a 10% contingency for surprises.',
    'Use open-source tools whenever practical.',
  ];

  function guessCurrency() {
    try {
      const locale = navigator.language || 'en-US';
      // Simple mapping by locale to currency; fallback USD
      if (locale.startsWith('en-GB')) return 'GBP';
      if (locale.startsWith('en-IN')) return 'INR';
      if (locale.startsWith('en-CA')) return 'CAD';
      if (locale.startsWith('en-AU')) return 'AUD';
      if (locale.startsWith('de')) return 'EUR';
      if (locale.startsWith('fr')) return 'EUR';
      if (locale.startsWith('es')) return 'EUR';
      return 'USD';
    } catch (e) {
      return 'USD';
    }
  }

  function toNumber(el) {
    const val = parseFloat(el.value);
    if (Number.isNaN(val) || !Number.isFinite(val) || val < 0) return 0;
    return val;
  }

  function calculateTotal() {
    const monthlySum =
      toNumber(inputs.rent) +
      toNumber(inputs.equipment) +
      toNumber(inputs.marketing) +
      toNumber(inputs.salaries) +
      toNumber(inputs.misc);

    let displaySum = monthlySum;
    let annualSum = monthlySum * 12;

    if (currentPeriod === 'annual') {
      displaySum = annualSum;
      resultTitleEl.textContent = 'Total Annual Budget';
      periodNoteEl.textContent = `Monthly: ${numberFmt.format(monthlySum)}`;
    } else {
      resultTitleEl.textContent = 'Total Monthly Budget';
      periodNoteEl.textContent = `Annual: ${numberFmt.format(annualSum)}`;
    }

    totalEl.textContent = numberFmt.format(displaySum);
    resultSection.classList.remove('hidden');

    // Optional creative add-on: random tip
    const tip = tips[Math.floor(Math.random() * tips.length)];
    tipEl.textContent = `Tip: ${tip}`;
  }

  function resetAll() {
    // Let the form reset clear inputs; we just reset UI
    totalEl.textContent = numberFmt.format(0);
    resultSection.classList.add('hidden');
    tipEl.textContent = '';
    periodNoteEl.textContent = '';
  }

  function switchPeriod(period) {
    currentPeriod = period;
    
    // Update button states
    if (period === 'monthly') {
      monthlyBtn.classList.add('active');
      annualBtn.classList.remove('active');
    } else {
      annualBtn.classList.add('active');
      monthlyBtn.classList.remove('active');
    }

    // Recalculate if results are visible
    if (!resultSection.classList.contains('hidden')) {
      calculateTotal();
    }
  }

  // Events
  calcBtn.addEventListener('click', calculateTotal);
  resetBtn.addEventListener('click', resetAll);
  monthlyBtn.addEventListener('click', () => switchPeriod('monthly'));
  annualBtn.addEventListener('click', () => switchPeriod('annual'));

  // Also allow Enter key to trigger calculation when focused in any input
  document.getElementById('budget-form').addEventListener('submit', function (e) {
    e.preventDefault();
    calculateTotal();
  });
})();
