document.addEventListener('DOMContentLoaded', () => {
    const initiativesList = document.getElementById('initiatives-list');
    const initiativeForm = document.getElementById('initiative-form');

    // Fetch initiatives from the API
    function fetchInitiatives() {
        fetch('/api/initiatives')
            .then(response => response.json())
            .then(data => {
                initiativesList.innerHTML = '';
                data.forEach(initiative => {
                    const li = document.createElement('li');
                    li.textContent = `${initiative.name}: ${initiative.description}`;
                    initiativesList.appendChild(li);
                });
            })
            .catch(error => console.error('Error fetching initiatives:', error));
    }

    // Add a new initiative
    initiativeForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('initiative-name').value;
        const description = document.getElementById('initiative-description').value;

        fetch('/api/initiatives', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, description }),
        })
            .then(response => {
                if (response.ok) {
                    fetchInitiatives();
                    initiativeForm.reset();
                } else {
                    console.error('Error adding initiative');
                }
            })
            .catch(error => console.error('Error adding initiative:', error));
    });

    // Initial fetch
    fetchInitiatives();
});