document.getElementById('calculateBtn').addEventListener('click', function() {
    const name = document.getElementById('name').value.trim();
    const mark1 = parseFloat(document.getElementById('mark1').value);
    const mark2 = parseFloat(document.getElementById('mark2').value);
    const mark3 = parseFloat(document.getElementById('mark3').value);

    if (!name) {
        alert('Please enter the student name.');
        return;
    }

    if (isNaN(mark1) || isNaN(mark2) || isNaN(mark3) || mark1 < 0 || mark1 > 100 || mark2 < 0 || mark2 > 100 || mark3 < 0 || mark3 > 100) {
        alert('Please enter valid marks between 0 and 100 for all subjects.');
        return;
    }

    const total = mark1 + mark2 + mark3;
    const average = total / 3;
    const status = average >= 50 ? 'PASS' : 'FAIL';

    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <p>Name: ${name}</p>
        <p>Total: ${total}</p>
        <p>Average: ${average.toFixed(2)}</p>
        <p>Status: ${status}</p>
    `;
    resultDiv.style.backgroundColor = status === 'PASS' ? '#d4edda' : '#f8d7da';
    resultDiv.style.color = status === 'PASS' ? '#155724' : '#721c24';
});
