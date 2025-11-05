const salaryForm = document.getElementById('salary-form');
const basicSalaryInput = document.getElementById('basic-salary');
const salaryModeSelect = document.getElementById('salary-mode');
const allowancesInput = document.getElementById('allowances');
const deductionsInput = document.getElementById('deductions');
const taxRateInput = document.getElementById('tax-rate');
const overtimeHoursInput = document.getElementById('overtime-hours');
const overtimeRateInput = document.getElementById('overtime-rate');

const resultsSection = document.getElementById('results');
const grossSalarySpan = document.getElementById('gross-salary');
const totalDeductionsSpan = document.getElementById('total-deductions');
const taxAmountSpan = document.getElementById('tax-amount');
const netSalarySpan = document.getElementById('net-salary');
const overtimeEarningsSpan = document.getElementById('overtime-earnings');
const totalSalarySpan = document.getElementById('total-salary');
const resetBtn = document.getElementById('reset-btn');

function formatCurrency(num) {
  return `$${num.toFixed(2)}`;
}

function validateInputs(data) {
  if (
    data.basicSalary < 0 ||
    data.allowances < 0 ||
    data.deductions < 0 ||
    data.taxRate < 0 ||
    data.taxRate > 100 ||
    data.overtimeHours < 0 ||
    data.overtimeRate < 0
  ) {
    alert('Please enter valid non-negative values and tax rate between 0 and 100.');
    return false;
  }
  return true;
}

salaryForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const basicSalary = parseFloat(basicSalaryInput.value);
  const salaryMode = salaryModeSelect.value;
  const allowances = parseFloat(allowancesInput.value) || 0;
  const deductions = parseFloat(deductionsInput.value) || 0;
  const taxRate = parseFloat(taxRateInput.value);
  const overtimeHours = parseFloat(overtimeHoursInput.value) || 0;
  const overtimeRate = parseFloat(overtimeRateInput.value) || 0;

  const inputData = {
    basicSalary,
    salaryMode,
    allowances,
    deductions,
    taxRate,
    overtimeHours,
    overtimeRate,
  };

  if (!validateInputs(inputData)) return;

  let grossSalary = basicSalary + allowances;

  const taxAmount = (grossSalary * taxRate) / 100;

  const totalDeductions = taxAmount + deductions;

  let netSalary = grossSalary - totalDeductions;

  let overtimeEarnings = 0;
  if (salaryMode === 'hourly') {
    overtimeEarnings = overtimeHours * overtimeRate;
  } else {
    const hourlyRate = basicSalary / 160;
    overtimeEarnings = overtimeHours * (overtimeRate || hourlyRate);
  }

  const totalSalary = netSalary + overtimeEarnings;

  grossSalarySpan.textContent = formatCurrency(grossSalary);
  taxAmountSpan.textContent = formatCurrency(taxAmount);
  totalDeductionsSpan.textContent = formatCurrency(totalDeductions);
  netSalarySpan.textContent = formatCurrency(netSalary);
  overtimeEarningsSpan.textContent = formatCurrency(overtimeEarnings);
  totalSalarySpan.textContent = formatCurrency(totalSalary);

  resultsSection.classList.remove('hidden');
});

resetBtn.addEventListener('click', () => {
  salaryForm.reset();
  resultsSection.classList.add('hidden');
});
