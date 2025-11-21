// CMS JavaScript
let portfolioData = [];
let editingId = null;

// Initialize CMS
document.addEventListener('DOMContentLoaded', () => {
    loadAllData();
    renderPortfolioList();
    setupNavigation();
    setupForms();
    setupImagePreview();
});

// Navigation
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sectionId = button.getAttribute('data-section');

            // Update active states
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// Load all data from localStorage
function loadAllData() {
    // Load portfolio
    const stored = localStorage.getItem('portfolioItems');
    if (stored) {
        try {
            portfolioData = JSON.parse(stored);
        } catch (e) {
            console.error('Error loading portfolio data:', e);
            portfolioData = getDefaultPortfolio();
        }
    } else {
        portfolioData = getDefaultPortfolio();
        savePortfolio();
    }

    // Load about content
    const aboutContent = localStorage.getItem('aboutContent');
    const aboutImage = localStorage.getItem('aboutImage');
    if (aboutContent) {
        document.getElementById('aboutContent').value = aboutContent;
    }
    if (aboutImage) {
        document.getElementById('aboutImage').value = aboutImage;
    }

    // Load contact info
    document.getElementById('contactEmail').value = localStorage.getItem('contactEmail') || 'info@dimitrisphotography.com';
    document.getElementById('contactPhone').value = localStorage.getItem('contactPhone') || '+1 (555) 123-4567';
    document.getElementById('contactLocation').value = localStorage.getItem('contactLocation') || 'New York, NY';
}

// Default portfolio data
function getDefaultPortfolio() {
    return [
        {
            id: Date.now() + 1,
            title: "Sunset Wedding",
            category: "wedding",
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070",
            description: "A beautiful sunset ceremony"
        },
        {
            id: Date.now() + 2,
            title: "Corporate Headshots",
            category: "portrait",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974",
            description: "Professional business portraits"
        },
        {
            id: Date.now() + 3,
            title: "Mountain Landscape",
            category: "landscape",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070",
            description: "Breathtaking mountain views"
        }
    ];
}

// Save portfolio to localStorage
function savePortfolio() {
    localStorage.setItem('portfolioItems', JSON.stringify(portfolioData));
}

// Render portfolio list
function renderPortfolioList() {
    const container = document.getElementById('portfolioList');
    container.innerHTML = '';

    if (portfolioData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">No portfolio items yet. Add your first item!</p>';
        return;
    }

    portfolioData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'portfolio-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/400x300?text=Image+Not+Found'">
            <div class="portfolio-card-content">
                <h3>${item.title}</h3>
                <p><strong>Category:</strong> ${item.category}</p>
                <p>${item.description}</p>
                <div class="portfolio-card-actions">
                    <button class="btn btn-secondary" onclick="editItem(${item.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Modal functions
function openAddModal() {
    editingId = null;
    document.getElementById('modalTitle').textContent = 'Add Portfolio Item';
    document.getElementById('portfolioForm').reset();
    document.getElementById('itemId').value = '';
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('portfolioModal').classList.add('active');
}

function editItem(id) {
    editingId = id;
    const item = portfolioData.find(i => i.id === id);
    if (!item) return;

    document.getElementById('modalTitle').textContent = 'Edit Portfolio Item';
    document.getElementById('itemId').value = item.id;
    document.getElementById('itemTitle').value = item.title;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemImage').value = item.image;
    document.getElementById('itemDescription').value = item.description;

    // Show image preview
    document.getElementById('imagePreview').innerHTML = `<img src="${item.image}" alt="Preview">`;

    document.getElementById('portfolioModal').classList.add('active');
}

function closeModal() {
    document.getElementById('portfolioModal').classList.remove('active');
    editingId = null;
}

function deleteItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        portfolioData = portfolioData.filter(item => item.id !== id);
        savePortfolio();
        renderPortfolioList();
        showAlert('Item deleted successfully!');
    }
}

// Setup forms
function setupForms() {
    // Portfolio form
    document.getElementById('portfolioForm').addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            id: editingId || Date.now(),
            title: document.getElementById('itemTitle').value,
            category: document.getElementById('itemCategory').value,
            image: document.getElementById('itemImage').value,
            description: document.getElementById('itemDescription').value
        };

        if (editingId) {
            // Update existing item
            const index = portfolioData.findIndex(item => item.id === editingId);
            if (index !== -1) {
                portfolioData[index] = formData;
            }
        } else {
            // Add new item
            portfolioData.push(formData);
        }

        savePortfolio();
        renderPortfolioList();
        closeModal();
        showAlert('Portfolio item saved successfully!');
    });

    // About form
    document.getElementById('aboutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const content = document.getElementById('aboutContent').value;
        const image = document.getElementById('aboutImage').value;

        localStorage.setItem('aboutContent', content);
        localStorage.setItem('aboutImage', image);
        showAlert('About content saved successfully!');
    });

    // Contact form
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        localStorage.setItem('contactEmail', document.getElementById('contactEmail').value);
        localStorage.setItem('contactPhone', document.getElementById('contactPhone').value);
        localStorage.setItem('contactLocation', document.getElementById('contactLocation').value);
        showAlert('Contact information saved successfully!');
    });
}

// Image preview
function setupImagePreview() {
    document.getElementById('itemImage').addEventListener('input', (e) => {
        const url = e.target.value;
        const preview = document.getElementById('imagePreview');

        if (url) {
            preview.innerHTML = `<img src="${url}" alt="Preview" onerror="this.src='https://via.placeholder.com/400x300?text=Invalid+URL'">`;
        } else {
            preview.innerHTML = '';
        }
    });
}

// Export data
function exportData() {
    const data = {
        portfolio: portfolioData,
        about: {
            content: localStorage.getItem('aboutContent') || '',
            image: localStorage.getItem('aboutImage') || ''
        },
        contact: {
            email: localStorage.getItem('contactEmail') || '',
            phone: localStorage.getItem('contactPhone') || '',
            location: localStorage.getItem('contactLocation') || ''
        }
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `photography-cms-backup-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);
    showAlert('Data exported successfully!');
}

// Import data
function importData() {
    const fileInput = document.getElementById('importFile');
    const file = fileInput.files[0];

    if (!file) {
        alert('Please select a file to import');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);

            // Validate data structure
            if (data.portfolio && Array.isArray(data.portfolio)) {
                portfolioData = data.portfolio;
                savePortfolio();
                renderPortfolioList();
            }

            if (data.about) {
                localStorage.setItem('aboutContent', data.about.content || '');
                localStorage.setItem('aboutImage', data.about.image || '');
                document.getElementById('aboutContent').value = data.about.content || '';
                document.getElementById('aboutImage').value = data.about.image || '';
            }

            if (data.contact) {
                localStorage.setItem('contactEmail', data.contact.email || '');
                localStorage.setItem('contactPhone', data.contact.phone || '');
                localStorage.setItem('contactLocation', data.contact.location || '');
                document.getElementById('contactEmail').value = data.contact.email || '';
                document.getElementById('contactPhone').value = data.contact.phone || '';
                document.getElementById('contactLocation').value = data.contact.location || '';
            }

            showAlert('Data imported successfully!');
            fileInput.value = '';
        } catch (error) {
            alert('Error importing data: ' + error.message);
        }
    };

    reader.readAsText(file);
}

// Show alert
function showAlert(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success';
    alert.textContent = message;
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.zIndex = '9999';

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Close modal when clicking outside
document.getElementById('portfolioModal').addEventListener('click', (e) => {
    if (e.target.id === 'portfolioModal') {
        closeModal();
    }
});
