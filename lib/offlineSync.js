// Offline-to-Online Sync System
// Runs in background, no UI needed

class OfflineSyncService {
    constructor() {
        this.OFFLINE_QUEUE_KEY = 'offline_crop_queue';
        this.SYNC_INTERVAL = 30000; // Check every 30 seconds
        this.syncTimer = null;
    }

    // Initialize the service
    init() {
        if (typeof window === 'undefined') return;

        // Start monitoring internet connection
        this.startSyncMonitor();

        // Listen for online/offline events
        window.addEventListener('online', () => this.handleOnline());
        window.addEventListener('offline', () => this.handleOffline());

        // Check if there's pending data on load
        if (navigator.onLine) {
            this.syncPendingData();
        }
    }

    // Save crop data when offline
    saveCropOffline(cropData) {
        const queue = this.getOfflineQueue();
        const crop = {
            ...cropData,
            id: Date.now(),
            timestamp: new Date().toISOString(),
            synced: false
        };

        queue.push(crop);
        localStorage.setItem(this.OFFLINE_QUEUE_KEY, JSON.stringify(queue));

        console.log('Crop saved offline:', crop);
        return crop;
    }

    // Get offline queue
    getOfflineQueue() {
        const data = localStorage.getItem(this.OFFLINE_QUEUE_KEY);
        return data ? JSON.parse(data) : [];
    }

    // Start sync monitor
    startSyncMonitor() {
        this.syncTimer = setInterval(() => {
            if (navigator.onLine) {
                this.syncPendingData();
            }
        }, this.SYNC_INTERVAL);
    }

    // Handle online event
    handleOnline() {
        console.log('Internet connected - Starting sync...');
        this.syncPendingData();
    }

    // Handle offline event
    handleOffline() {
        console.log('Internet disconnected - Offline mode active');
    }

    // Sync pending data to server
    async syncPendingData() {
        const queue = this.getOfflineQueue();
        const pending = queue.filter(item => !item.synced);

        if (pending.length === 0) return;

        console.log(`Syncing ${pending.length} pending crops...`);

        for (const crop of pending) {
            try {
                // Upload crop to server
                await this.uploadCrop(crop);

                // Mark as synced
                crop.synced = true;

                // Match with buyers
                await this.matchBuyers(crop);

                // Notify buyers
                await this.notifyBuyers(crop);

            } catch (error) {
                console.error('Sync failed for crop:', crop.id, error);
            }
        }

        // Update queue
        localStorage.setItem(this.OFFLINE_QUEUE_KEY, JSON.stringify(queue));

        // Clean up synced items older than 7 days
        this.cleanupOldData();
    }

    // Upload crop to server (mock implementation)
    async uploadCrop(crop) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Crop uploaded:', crop.name);
                resolve({ success: true, cropId: crop.id });
            }, 1000);
        });
    }

    // Match crop with potential buyers
    async matchBuyers(crop) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Mock buyer matching logic
                const buyers = [
                    { id: 1, name: 'Buyer 1', phone: '+919876543210', location: 'Mumbai' },
                    { id: 2, name: 'Buyer 2', phone: '+919876543211', location: 'Delhi' }
                ];

                console.log(`Matched ${buyers.length} buyers for ${crop.name}`);
                resolve(buyers);
            }, 500);
        });
    }

    // Notify buyers via SMS and WhatsApp
    async notifyBuyers(crop) {
        const buyers = await this.matchBuyers(crop);

        for (const buyer of buyers) {
            // Send SMS notification
            this.sendSMS(buyer, crop);

            // Send WhatsApp notification
            this.sendWhatsApp(buyer, crop);
        }
    }

    // Send SMS notification (mock)
    sendSMS(buyer, crop) {
        const message = `New crop available: ${crop.name}, ${crop.quantity} ${crop.unit} @ ₹${crop.price}. Location: ${crop.location}. Contact farmer for details.`;

        console.log(`SMS sent to ${buyer.phone}:`, message);

        // In production, integrate with SMS API like Fast2SMS, Twilio, etc.
        // Example: await fetch('/api/send-sms', { method: 'POST', body: JSON.stringify({ phone: buyer.phone, message }) });
    }

    // Send WhatsApp notification (mock)
    sendWhatsApp(buyer, crop) {
        const message = `🌾 *New Crop Alert*\n\nCrop: ${crop.name}\nQuantity: ${crop.quantity} ${crop.unit}\nPrice: ₹${crop.price}\nLocation: ${crop.location}\n\nInterested? Reply to connect with farmer.`;

        console.log(`WhatsApp sent to ${buyer.phone}:`, message);

        // In production, integrate with WhatsApp Business API
        // Example: await fetch('/api/send-whatsapp', { method: 'POST', body: JSON.stringify({ phone: buyer.phone, message }) });
    }

    // Clean up old synced data
    cleanupOldData() {
        const queue = this.getOfflineQueue();
        const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);

        const cleaned = queue.filter(item => {
            if (item.synced) {
                const itemTime = new Date(item.timestamp).getTime();
                return itemTime > sevenDaysAgo;
            }
            return true; // Keep unsynced items
        });

        localStorage.setItem(this.OFFLINE_QUEUE_KEY, JSON.stringify(cleaned));
    }

    // Get sync status
    getSyncStatus() {
        const queue = this.getOfflineQueue();
        const pending = queue.filter(item => !item.synced).length;
        const synced = queue.filter(item => item.synced).length;

        return {
            isOnline: navigator.onLine,
            pending,
            synced,
            total: queue.length
        };
    }

    // Stop the service
    destroy() {
        if (this.syncTimer) {
            clearInterval(this.syncTimer);
        }
        window.removeEventListener('online', this.handleOnline);
        window.removeEventListener('offline', this.handleOffline);
    }
}

// Create singleton instance
const offlineSyncService = new OfflineSyncService();

export default offlineSyncService;
