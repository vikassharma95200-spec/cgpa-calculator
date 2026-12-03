const rows = document.getElementById('semesterRows');
const error = document.getElementById('error');
let semesterCount = 0;

function addSemester(sgpa = '', credits = '') {
  semesterCount++;
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="semester-name">Semester ${semesterCount}</td>
    <td><input type="number" class="sgpa" min="0" max="10" step="0.01" placeholder="e.g. 8.2" value="${sgpa}" aria-label="Semester ${semesterCount} SGPA"></td>
    <td><input type="number" class="credits" min="0.01" step="0.01" placeholder="e.g. 22" value="${credits}" aria-label="Semester ${semesterCount} credits"></td>
    <td><button class="remove" type="button" aria-label="Remove semester">✕</button></td>`;
  tr.querySelector('.remove').addEventListener('click', () => {
    tr.remove();
    renumberRows();
  });
  rows.appendChild(tr);
}

function renumberRows() {
  [...rows.children].forEach((row, index) => {
    row.querySelector('.semester-name').textContent = `Semester ${index + 1}`;
    row.querySelector('.sgpa').setAttribute('aria-label', `Semester ${index + 1} SGPA`);
    row.querySelector('.credits').setAttribute('aria-label', `Semester ${index + 1} credits`);
  });
  semesterCount = rows.children.length;
}

document.getElementById('addSemester').addEventListener('click', () => addSemester());

document.getElementById('calculate').addEventListener('click', () => {
  error.textContent = '';
  const entries = [...rows.querySelectorAll('tr')];
  if (!entries.length) {
    error.textContent = 'Please add at least one semester.';
    return;
  }
  let weightedTotal = 0, totalCredits = 0;
  for (let i = 0; i < entries.length; i++) {
    const sgpaInput = entries[i].querySelector('.sgpa');
    const creditInput = entries[i].querySelector('.credits');
    const sgpa = Number(sgpaInput.value);
    const credits = Number(creditInput.value);
    if (sgpaInput.value === '' || creditInput.value === '' ||
        !Number.isFinite(sgpa) || sgpa < 0 || sgpa > 10 ||
        !Number.isFinite(credits) || credits <= 0) {
      error.textContent = `Check Semester ${i + 1}: enter SGPA from 0 to 10 and credits greater than 0.`;
      (sgpaInput.value === '' || sgpa < 0 || sgpa > 10 ? sgpaInput : creditInput).focus();
      return;
    }
    weightedTotal += sgpa * credits;
    totalCredits += credits;
  }
  const cgpa = weightedTotal / totalCredits;
  document.getElementById('cgpa').textContent = cgpa.toFixed(2);
  document.getElementById('resultCaption').textContent = `Your weighted CGPA is ${cgpa.toFixed(2)} out of 10.`;
  document.getElementById('totalSemesters').textContent = entries.length;
  document.getElementById('totalCredits').textContent = Number(totalCredits.toFixed(2));
});

document.getElementById('reset').addEventListener('click', () => {
  rows.innerHTML = '';
  semesterCount = 0;
  addSemester();
  document.getElementById('cgpa').textContent = '—';
  document.getElementById('resultCaption').textContent = 'Your result will appear here.';
  document.getElementById('totalSemesters').textContent = '0';
  document.getElementById('totalCredits').textContent = '0';
  error.textContent = '';
});

addSemester();
addSemester();
addSemester();
