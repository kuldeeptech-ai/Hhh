// Multi-Gift Claim System JavaScript

class MultiGiftClaimSystem {
    constructor() {
        this.currentGift = null;
        this.tasks = {
            youtube: false,
            link: false
        };
        this.initializeEventListeners();
        this.renderGiftsGrid();
    }

    initializeEventListeners() {
        // Gift selection (dynamic)
        document.addEventListener('click', (event) => {
            if (event.target.closest('.gift-card')) {
                const giftId = event.target.closest('.gift-card').dataset.giftId;
                this.selectGift(giftId);
            }
        });

        // Task verification buttons
        document.getElementById('verifyYoutube').addEventListener('click', () => {
            this.verifyYoutubeTask();
        });

        document.getElementById('verifyLink').addEventListener('click', () => {
            this.verifyLinkTask();
        });

        // Copy code button
        document.getElementById('copyCode').addEventListener('click', () => {
            this.copyGiftCode();
        });

        // Claim another gift button
        document.getElementById('claimAnother').addEventListener('click', () => {
            this.claimAnotherGift();
        });

        // Success modal close
        document.getElementById('closeSuccess').addEventListener('click', () => {
            this.claimAnotherGift();
        });

        // Track link clicks
        document.getElementById('youtubeLink').addEventListener('click', () => {
            this.trackYoutubeClick();
        });

        document.getElementById('shortLink').addEventListener('click', () => {
            this.trackLinkClick();
        });
    }

    renderGiftsGrid() {
        const giftsGrid = document.getElementById('giftsGrid');
        const gifts = giftDataManager.getAllGifts();
        
        giftsGrid.innerHTML = gifts.map(gift => `
            <div class="gift-card ${gift.claimed ? 'claimed' : ''}" data-gift-id="${gift.id}">
                <div class="gift-icon" style="background: ${gift.color}">
                    <i class="${gift.icon}"></i>
                </div>
                <div class="gift-content">
                    <h3>${gift.name}</h3>
                    <p class="gift-value">${gift.value}</p>
                    <p class="gift-description">${gift.description}</p>
                    ${gift.claimed ? 
                        '<span class="claimed-badge"><i class="fas fa-check"></i> Claimed</span>' :
                        `<button class="select-gift-btn" data-gift-id="${gift.id}">
                            <i class="fas fa-gift"></i> Claim This Gift
                         </button>`
                    }
                </div>
            </div>
        `).join('');
    }

    selectGift(giftId) {
        const gift = giftDataManager.getGiftById(giftId);
        
        if (!gift) {
            alert('Gift not found!');
            return;
        }

        if (gift.claimed) {
            alert('This gift has already been claimed!');
            return;
        }

        this.currentGift = gift;
        this.openClaimModal(gift);
    }

    openClaimModal(gift) {
        // Update modal with selected gift info
        const giftInfo = document.getElementById('selectedGiftInfo');
        giftInfo.innerHTML = `
            <div class="selected-gift">
                <div class="gift-icon" style="background: ${gift.color}">
                    <i class="${gift.icon}"></i>
                </div>
                <div class="gift-details">
                    <h3>${gift.name}</h3>
                    <p class="gift-value">${gift.value}</p>
                    <p>${gift.description}</p>
                </div>
            </div>
        `;

        // Reset tasks for new gift
        this.resetTasks();
        
        // Show modal (non-closable)
        const modal = document.getElementById('claimModal');
        modal.style.display = 'block';
        
        // Prevent closing by clicking outside or ESC
        this.preventModalClose();
    }

    preventModalClose() {
        const modal = document.getElementById('claimModal');
        
        // Remove any existing close event listeners
        modal.onclick = null;
        
        // Prevent closing when clicking outside
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                // Show warning instead of closing
                this.showCannotCloseWarning();
            }
        });

        // Prevent ESC key from closing
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                this.showCannotCloseWarning();
            }
        });
    }

    showCannotCloseWarning() {
        // Create a subtle warning notification
        const warning = document.createElement('div');
        warning.className = 'modal-warning';
        warning.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            Please complete all tasks to claim your gift!
        `;
        
        document.body.appendChild(warning);
        
        // Remove warning after 3 seconds
        setTimeout(() => {
            if (warning.parentNode) {
                warning.parentNode.removeChild(warning);
            }
        }, 3000);
    }

    trackYoutubeClick() {
        // Store timestamp when user clicks YouTube link
        const timestampKey = `youtubeClickTime_${this.currentGift.id}`;
        localStorage.setItem(timestampKey, Date.now().toString());
        
        // Enable verify button after a short delay
        setTimeout(() => {
            document.getElementById('verifyYoutube').disabled = false;
        }, 2000);
    }

    trackLinkClick() {
        // Store timestamp when user clicks short link
        const timestampKey = `linkClickTime_${this.currentGift.id}`;
        localStorage.setItem(timestampKey, Date.now().toString());
        
        // Enable verify button after a short delay
        setTimeout(() => {
            document.getElementById('verifyLink').disabled = false;
        }, 2000);
    }

    verifyYoutubeTask() {
        const timestampKey = `youtubeClickTime_${this.currentGift.id}`;
        const clickTime = localStorage.getItem(timestampKey);
        const currentTime = Date.now();
        
        // Check if user clicked the link at least 30 seconds ago
        if (clickTime && (currentTime - parseInt(clickTime)) >= 30000) {
            this.completeTask('youtube', 'task1', 'task1Status');
            this.checkAllTasksComplete();
        } else {
            alert('Please wait at least 30 seconds after subscribing to verify.');
        }
    }

    verifyLinkTask() {
        const timestampKey = `linkClickTime_${this.currentGift.id}`;
        const clickTime = localStorage.getItem(timestampKey);
        const youtubeCompleted = this.tasks.youtube;
        
        if (!youtubeCompleted) {
            alert('Please complete the YouTube subscription task first.');
            return;
        }

        const currentTime = Date.now();
        
        // Check if user clicked the link at least 10 seconds ago
        if (clickTime && (currentTime - parseInt(clickTime)) >= 10000) {
            this.completeTask('link', 'task2', 'task2Status');
            this.checkAllTasksComplete();
        } else {
            alert('Please wait at least 10 seconds after opening the link to verify.');
        }
    }

    completeTask(taskType, taskId, statusId) {
        this.tasks[taskType] = true;
        
        // Update UI
        const taskElement = document.getElementById(taskId);
        const statusElement = document.getElementById(statusId);
        
        taskElement.style.background = '#d4edda';
        taskElement.style.border = '2px solid #28a745';
        
        statusElement.innerHTML = '<i class="fas fa-check-circle" style="color: #28a745;"></i>';
        statusElement.classList.add('completed');
        
        // Disable verify button
        const verifyBtn = taskElement.querySelector('.verify-btn');
        verifyBtn.disabled = true;
        verifyBtn.textContent = 'Completed';
        verifyBtn.style.background = '#28a745';
    }

    checkAllTasksComplete() {
        if (this.tasks.youtube && this.tasks.link) {
            this.generateGiftCode();
        }
    }

    generateGiftCode() {
        const giftCode = this.generateRandomCode();
        document.getElementById('generatedCode').textContent = giftCode;
        document.getElementById('giftSection').style.display = 'block';
        
        // Mark gift as claimed in data
        giftDataManager.markGiftAsClaimed(this.currentGift.id);
        
        // Show success modal after a short delay
        setTimeout(() => {
            this.closeClaimModal();
            this.showSuccessModal();
            this.renderGiftsGrid(); // Update grid to show claimed status
        }, 2000);
    }

    generateRandomCode() {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return code;
    }

    copyGiftCode() {
        const code = document.getElementById('generatedCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
            const copyBtn = document.getElementById('copyCode');
            copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            copyBtn.style.background = '#28a745';
            
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Code';
                copyBtn.style.background = '#333';
            }, 2000);
        });
    }

    claimAnotherGift() {
        this.closeSuccessModal();
        this.currentGift = null;
    }

    showSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'block';
    }

    closeClaimModal() {
        const modal = document.getElementById('claimModal');
        modal.style.display = 'none';
        
        // Remove ESC key prevention
        document.removeEventListener('keydown', this.preventEscClose);
    }

    closeSuccessModal() {
        const modal = document.getElementById('successModal');
        modal.style.display = 'none';
    }

    resetTasks() {
        this.tasks = {
            youtube: false,
            link: false
        };
        
        // Reset UI
        document.getElementById('giftSection').style.display = 'none';
        document.getElementById('verifyYoutube').disabled = true;
        document.getElementById('verifyLink').disabled = true;
        
        // Reset task styles
        const tasks = document.querySelectorAll('.task');
        tasks.forEach(task => {
            task.style.background = '#f8f9fa';
            task.style.border = 'none';
        });
        
        // Reset status icons
        const statusElements = document.querySelectorAll('.task-status');
        statusElements.forEach(status => {
            status.innerHTML = '<i class="fas fa-clock"></i>';
            status.classList.remove('completed');
        });
        
        // Reset verify buttons
        const verifyBtns = document.querySelectorAll('.verify-btn');
        verifyBtns.forEach(btn => {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-check"></i> Verify';
            btn.style.background = '#28a745';
        });
        
        // Clear timestamp keys for current gift
        if (this.currentGift) {
            localStorage.removeItem(`youtubeClickTime_${this.currentGift.id}`);
            localStorage.removeItem(`linkClickTime_${this.currentGift.id}`);
        }
    }

    preventEscClose(event) {
        if (event.key === 'Escape') {
            event.preventDefault();
        }
    }
}

// Initialize the multi-gift claim system
document.addEventListener('DOMContentLoaded', () => {
    new MultiGiftClaimSystem();
});
