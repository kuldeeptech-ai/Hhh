// Gift Data Management System

class GiftDataManager {
    constructor() {
        this.storageKey = 'giftClaimWebsiteData';
        this.defaultGifts = [
            {
                id: 1,
                name: "Amazon Gift Card",
                value: "$25",
                icon: "fas fa-shopping-cart",
                color: "#FF9900",
                description: "Shop anything on Amazon",
                claimed: false,
                claimedAt: null
            },
            {
                id: 2,
                name: "Steam Wallet Code",
                value: "$20",
                icon: "fab fa-steam",
                color: "#1b2838",
                description: "Buy games on Steam platform",
                claimed: false,
                claimedAt: null
            },
            {
                id: 3,
                name: "Google Play Credit",
                value: "$15",
                icon: "fab fa-google-play",
                color: "#3bccff",
                description: "Purchase apps and games",
                claimed: false,
                claimedAt: null
            },
            {
                id: 4,
                name: "iTunes Gift Card",
                value: "$30",
                icon: "fab fa-itunes",
                color: "#EA4CC0",
                description: "Buy music and apps on iTunes",
                claimed: false,
                claimedAt: null
            },
            {
                id: 5,
                name: "Netflix Subscription",
                value: "1 Month",
                icon: "fab fa-netflix",
                color: "#E50914",
                description: "Stream movies and shows",
                claimed: false,
                claimedAt: null
            },
            {
                id: 6,
                name: "Spotify Premium",
                value: "3 Months",
                icon: "fab fa-spotify",
                color: "#1DB954",
                description: "Ad-free music streaming",
                claimed: false,
                claimedAt: null
            },
            {
                id: 7,
                name: "PlayStation Store",
                value: "$25",
                icon: "fab fa-playstation",
                color: "#0070D1",
                description: "Buy PS games and content",
                claimed: false,
                claimedAt: null
            },
            {
                id: 8,
                name: "Xbox Gift Card",
                value: "$20",
                icon: "fab fa-xbox",
                color: "#107C10",
                description: "Purchase Xbox games",
                claimed: false,
                claimedAt: null
            },
            {
                id: 9,
                name: "Nintendo eShop",
                value: "$15",
                icon: "fas fa-gamepad",
                color: "#E60012",
                description: "Buy Nintendo games",
                claimed: false,
                claimedAt: null
            },
            {
                id: 10,
                name: "Discord Nitro",
                value: "1 Month",
                icon: "fab fa-discord",
                color: "#5865F2",
                description: "Enhanced Discord features",
                claimed: false,
                claimedAt: null
            },
            {
                id: 11,
                name: "Uber Gift Card",
                value: "$25",
                icon: "fas fa-car",
                color: "#000000",
                description: "Ride discounts and food delivery",
                claimed: false,
                claimedAt: null
            },
            {
                id: 12,
                name: "Airbnb Credit",
                value: "$50",
                icon: "fas fa-home",
                color: "#FF5A5F",
                description: "Book unique accommodations",
                claimed: false,
                claimedAt: null
            },
            {
                id: 13,
                name: "Starbucks Card",
                value: "$15",
                icon: "fas fa-coffee",
                color: "#00704A",
                description: "Enjoy premium coffee",
                claimed: false,
                claimedAt: null
            },
            {
                id: 14,
                name: "Target Gift Card",
                value: "$30",
                icon: "fas fa-bullseye",
                color: "#CC0000",
                description: "Shop at Target stores",
                claimed: false,
                claimedAt: null
            },
            {
                id: 15,
                name: "Walmart Gift Card",
                value: "$25",
                icon: "fas fa-store",
                color: "#004C91",
                description: "Shop everything at Walmart",
                claimed: false,
                claimedAt: null
            }
        ];
        
        this.initializeData();
    }

    initializeData() {
        const stored = localStorage.getItem(this.storageKey);
        if (!stored) {
            this.saveData(this.defaultGifts);
        }
    }

    getAllGifts() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : this.defaultGifts;
    }

    getGiftById(id) {
        const gifts = this.getAllGifts();
        return gifts.find(gift => gift.id === parseInt(id));
    }

    updateGift(giftId, updates) {
        const gifts = this.getAllGifts();
        const giftIndex = gifts.findIndex(gift => gift.id === parseInt(giftId));
        
        if (giftIndex !== -1) {
            gifts[giftIndex] = { ...gifts[giftIndex], ...updates };
            this.saveData(gifts);
            return true;
        }
        return false;
    }

    addGift(giftData) {
        const gifts = this.getAllGifts();
        const newGift = {
            id: this.generateNewId(gifts),
            name: giftData.name,
            value: giftData.value,
            icon: giftData.icon || "fas fa-gift",
            color: giftData.color || "#667eea",
            description: giftData.description || "Amazing gift reward",
            claimed: false,
            claimedAt: null
        };
        
        gifts.push(newGift);
        this.saveData(gifts);
        return newGift;
    }

    deleteGift(giftId) {
        let gifts = this.getAllGifts();
        const initialLength = gifts.length;
        gifts = gifts.filter(gift => gift.id !== parseInt(giftId));
        
        if (gifts.length < initialLength) {
            this.saveData(gifts);
            return true;
        }
        return false;
    }

    markGiftAsClaimed(giftId) {
        return this.updateGift(giftId, {
            claimed: true,
            claimedAt: new Date().toISOString()
        });
    }

    getClaimedGifts() {
        const gifts = this.getAllGifts();
        return gifts.filter(gift => gift.claimed);
    }

    getUnclaimedGifts() {
        const gifts = this.getAllGifts();
        return gifts.filter(gift => !gift.claimed);
    }

    generateNewId(gifts) {
        if (gifts.length === 0) return 1;
        const maxId = Math.max(...gifts.map(gift => gift.id));
        return maxId + 1;
    }

    saveData(gifts) {
        localStorage.setItem(this.storageKey, JSON.stringify(gifts));
    }

    resetData() {
        this.saveData(this.defaultGifts);
    }

    exportData() {
        return JSON.stringify(this.getAllGifts(), null, 2);
    }

    importData(jsonData) {
        try {
            const gifts = JSON.parse(jsonData);
            if (Array.isArray(gifts)) {
                this.saveData(gifts);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Invalid JSON data:', error);
            return false;
        }
    }
}

// Initialize global gift data manager
const giftDataManager = new GiftDataManager();
