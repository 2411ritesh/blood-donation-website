// Initialize data from localStorage
let donors = JSON.parse(localStorage.getItem('donors')) || [];
let requests = JSON.parse(localStorage.getItem('requests')) || [];

// Donor Form Submission
document.getElementById('donorForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const donor = {
        name: document.getElementById('name').value,
        bloodGroup: document.getElementById('bloodGroup').value,
        contact: document.getElementById('contact').value,
        city: document.getElementById('city').value
    };
    donors.push(donor);
    localStorage.setItem('donors', JSON.stringify(donors));
    alert('Donor registered successfully!');
    document.getElementById('donorForm').reset();
    displayDonors();
});

// Request Form Submission
document.getElementById('requestForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const request = {
        name: document.getElementById('reqName').value,
        bloodGroup: document.getElementById('reqBloodGroup').value,
        contact: document.getElementById('reqContact').value,
        city: document.getElementById('reqCity').value
    };
    requests.push(request);
    localStorage.setItem('requests', JSON.stringify(requests));
    alert('Blood request submitted successfully!');
    document.getElementById('requestForm').reset();
});

// Display Donors
function displayDonors(filterBloodGroup = '') {
    const donorTableBody = document.getElementById('donorTableBody');
    donorTableBody.innerHTML = '';
    const filteredDonors = filterBloodGroup
        ? donors.filter(donor => donor.bloodGroup === filterBloodGroup)
        : donors;
    filteredDonors.forEach(donor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${donor.name}</td>
            <td>${donor.bloodGroup}</td>
            <td>${donor.contact}</td>
            <td>${donor.city}</td>
        `;
        donorTableBody.appendChild(row);
    });
}

// Filter Donors by Blood Group
document.getElementById('filterBloodGroup').addEventListener('change', function() {
    displayDonors(this.value);
});

// Initial Display of Donors
displayDonors();