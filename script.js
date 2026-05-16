function scrollToChecker() {
    document.getElementById('checker').scrollIntoView({
        behavior: 'smooth'
    });
}

function predictHealth() {

    let symptoms = Array.from(document.getElementById('symptoms').selectedOptions)
        .map(option => option.value);

    let result = document.getElementById('result');

    let deficiency = "";
    let disease = "";
    let foods = "";

    if (symptoms.includes('fatigue')) {
        deficiency = 'Iron Deficiency';
        disease = 'Anemia Risk';
        foods = 'Spinach, Beetroot, Dates';
    }

    if (symptoms.includes('bone_pain')) {
        deficiency = 'Vitamin D Deficiency';
        disease = 'Weak Bone Health';
        foods = 'Milk, Fish, Eggs';
    }

    if (symptoms.includes('hair_fall')) {
        deficiency = 'Biotin Deficiency';
        disease = 'Hair Weakness';
        foods = 'Nuts, Eggs, Seeds';
    }

    if (symptoms.includes('night_blindness')) {
        deficiency = 'Vitamin A Deficiency';
        disease = 'Vision Problems';
        foods = 'Carrots, Pumpkin';
    }

    if (symptoms.length === 0) {
        result.innerHTML = `
            <p>Please select symptoms.</p>
        `;
        return;
    }

    result.innerHTML = `
        <p><strong>Possible Vitamin Deficiency:</strong> ${deficiency}</p>
        <p><strong>Possible Disease:</strong> ${disease}</p>
        <p><strong>Recommended Foods:</strong> ${foods}</p>
        <p><strong>Health Advice:</strong> Drink water, sleep properly, and consult a doctor if symptoms continue.</p>
    `;
}

const ctx = document.getElementById('healthChart');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Vitamin D', 'Iron', 'Protein', 'Vitamin A'],
        datasets: [{
            label: 'Nutrition Levels',
            data: [65, 40, 75, 55],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});