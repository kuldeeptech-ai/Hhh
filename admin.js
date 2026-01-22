// Enhanced Admin Panel JavaScript

class EnhancedAdminPanel {
    constructor() {
        this.giftGenerator = new GiftGenerator();
        this.initializeEventListeners();
        this.loadStatistics();
        this.loadGiftsList();
    }

    initializeEventListeners() {
        // Add gift form
        document.getElementById('addGiftForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addNewGift();
        });

        // Generate random gift
        document.getElementById('generateRandomGift').addEventListener('click', () => {
            this.generateRandomGift();
        });

        // Copy random code
        document.getElementById('copyRandomCode').addEventListener('click', () => {
            this.copyRandomCode();
        });

        // Data management
        document.getElementById('exportData').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('importData').addEventListener('click', () => {
            document.getElementById('importFile').click();
        });

        document.getElementById('importFile').addEventListener('change', (e) => {
            this.importData(e);
        });

        document.getElementById('resetData').addEventListener('click', () => {
            this.resetData();
        });
    }

    loadStatistics() {
        const allGifts = giftDataManager.getAllGifts();
        const claimedGifts = giftDataManager.getClaimedGifts();
        const availableGifts = giftDataManager.getUnclaimedGifts();

        document.getElementById('totalGifts').textContent = allGifts.length;
        document.getElementById('claimedGifts').textContent = claimedGifts.length;
        document.getElementById('availableGifts').textContent = availableGifts.length;
    }

    loadGiftsList() {
        const giftsList = document.getElementById('giftsList');
        const gifts = giftDataManager.getAllGifts();

        if (gifts.length === 0) {
            giftsList.innerHTML = '<p>No gifts available. Add some gifts to get started.</p>';
            return;
        }

        let listHTML = '';
        gifts.forEach(gift => {
            listHTML += `
                <div class="gift-admin-item">
                    <div class="gift-admin-info">
                        <div class="gift-admin-icon" style="background: ${gift.color}">
                            <i class="${gift.icon}"></i>
                        </div>
                        <div class="gift-admin-details">
                            <h4>${gift.name}</h4>
                            <p>${gift.value} ${gift.claimed ? '• Already Claimed' : '• Available'}</p>
                        </div>
                    </div>
                    <div class="gift-admin-actions">
                        ${!gift.claimed ? `
                            <button class="btn btn-danger btn-small" onclick="adminPanel.deleteGift(${gift.id})">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        ` : `
                            <span class="claimed-badge">Claimed</span>
                        `}
                    </div>
                </div>
            `;
        });

        giftsList.innerHTML = listHTML;
    }

    addNewGift() {
        const name = document.getElementById('giftName').value.trim();
        const value = document.getElementById('giftValue').value.trim();
        const description = document.getElementById('giftDescription').value.trim();
        const icon = document.getElementById('giftIcon').value;
        const color = document.getElementById('giftColor').value;

        if (!name || !value) {
            alert('Please fill in all required fields.');
            return;
        }

        const newGift = giftDataManager.addGift({
            name: name,
            value: value,
            description: description,
            icon: icon,
            color: color
        });

        if (newGift) {
            // Reset form
            document.getElementById('addGiftForm').reset();
            
            // Reload data
            this.loadStatistics();
            this.loadGiftsList();
            
            // Show success message
            alert(`Gift "${name}" added successfully!`);
        } else {
            alert('Failed to add gift. Please try again.');
        }
    }

    deleteGift(giftId) {
        if (confirm('Are you sure you want to delete this gift? This action cannot be undone.')) {
            const success = giftDataManager.deleteGift(giftId);
            
            if (success) {
                this.loadStatistics();
                this.loadGiftsList();
                alert('Gift deleted successfully!');
            } else {
                alert('Failed to delete gift. Please try again.');
            }
        }
    }

    generateRandomGift() {
        const gift = this.giftGenerator.generateRandomGift();
        
        document.getElementById('randomGiftType').textContent = gift.type;
        document.getElementById('randomGiftValue').textContent = gift.value;
        document.getElementById('randomGiftCode').textContent = gift.code;
        document.getElementById('randomGiftTime').textContent = gift.generatedAt;
        document.getElementById('generatedRandomGift').style.display = 'block';
    }

    copyRandomCode() {
        const code = document.getElementById('randomGiftCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const copyBtn = document.getElementById('copyRandomCode');
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = '#28a745';
            
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Code';
                copyBtn.style.background = '#007bff';
            }, 2000);
        });
    }

    exportData() {
        const data = giftDataManager.exportData();
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `gift-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert('Data exported successfully!');
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const success = giftDataManager.importData(e.target.result);
                if (success) {
                    this.loadStatistics();
                    this.loadGiftsList();
                    alert('Data imported successfully!');
                } else {
                    alert('Failed to import data. Please check the file format.');
                }
            } catch (error) {
                alert('Error reading file: ' + error.message);
            }
        };
        reader.readAsText(file);
        
        // Reset file input
        event.target.value = '';
    }

    resetData() {
        if (confirm('Are you sure you want to reset all data? This will delete all gifts and cannot be undone.')) {
            giftDataManager.resetData();
            this.loadStatistics();
            this.loadGiftsList();
            alert('All data has been reset to default values.');
        }
    }
}

// Gift Generator class
class GiftGenerator {
    constructor() {
        this.giftTypes = [
            { name: 'Amazon Gift Card', value: '$25' },
            { name: 'Steam Wallet Code', value: '$20' },
            { name: 'Google Play Credit', value: '$15' },
            { name: 'iTunes Gift Card', value: '$30' },
            { name: 'Netflix Subscription', value: '1 Month' },
            { name: 'Spotify Premium', value: '3 Months' },
            { name: 'PlayStation Store', value: '$25' },
            { name: 'Xbox Gift Card', value: '$20' },
            { name: 'Nintendo eShop', value: '$15' },
            { name: 'Discord Nitro', value: '1 Month' },
            { name: 'Uber Gift Card', value: '$25' },
            { name: 'Airbnb Credit', value: '$50' },
            { name: 'Starbucks Card', value: '$15' },
            { name: 'Target Gift Card', value: '$30' },
            { name: 'Walmart Gift Card', value: '$25' }
        ];
    }

    generateRandomGift() {
        const randomType = this.giftTypes[Math.floor(Math.random() * this.giftTypes.length)];
        const randomCode = this.generateCode();
        
        return {
            type: randomType.name,
            value: randomType.value,
            code: randomCode,
            generatedAt: new Date().toLocaleString()
        };
    }

    generateCode() {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 12; i++) {
            code += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return code.match(/.{1,4}/g).join('-');
    }
}

// Initialize admin panel
const adminPanel = new EnhancedAdminPanel();
