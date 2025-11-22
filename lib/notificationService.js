/**
 * Notification Service
 * Handles SMS/WhatsApp notifications, crop-buyer matching, and notification queue
 */

// Notification Types
export const NOTIFICATION_TYPES = {
    SMS: 'sms',
    WHATSAPP: 'whatsapp',
    EMAIL: 'email',
    PUSH: 'push'
};

// Get all buyers with their preferences
export function getAllBuyers() {
    const users = JSON.parse(localStorage.getItem('krishi_users') || '[]');
    return users.filter(u => u.role === 'buyer');
}

// Get buyer notification preferences
export function getBuyerPreferences(buyerId) {
    const preferences = JSON.parse(localStorage.getItem('buyer_preferences') || '{}');
    return preferences[buyerId] || {
        notificationChannels: {
            sms: true,
            whatsapp: true,
            email: false,
            push: true
        },
        interests: {
            crops: [],
            locations: [],
            maxPrice: null,
            minQuantity: null
        },
        frequency: 'instant', // 'instant' or 'daily_digest'
        phone: ''
    };
}

// Save buyer preferences
export function saveBuyerPreferences(buyerId, preferences) {
    const allPreferences = JSON.parse(localStorage.getItem('buyer_preferences') || '{}');
    allPreferences[buyerId] = preferences;
    localStorage.setItem('buyer_preferences', JSON.stringify(allPreferences));
}

// Match crop with buyer interests
export function matchCropWithBuyers(crop) {
    const buyers = getAllBuyers();
    const matchedBuyers = [];

    buyers.forEach(buyer => {
        const prefs = getBuyerPreferences(buyer.id);

        // Check if buyer has set any interests
        if (!prefs.interests.crops.length && !prefs.interests.locations.length) {
            return; // Skip buyers without preferences
        }

        let isMatch = false;

        // Check crop type match
        if (prefs.interests.crops.length === 0 ||
            prefs.interests.crops.includes(crop.cropType) ||
            prefs.interests.crops.includes('All Crops')) {
            isMatch = true;
        }

        // Check location match
        if (prefs.interests.locations.length > 0) {
            const locationMatch = prefs.interests.locations.some(loc =>
                crop.location?.toLowerCase().includes(loc.toLowerCase())
            );
            if (!locationMatch) isMatch = false;
        }

        // Check price constraint
        if (prefs.interests.maxPrice && crop.price > prefs.interests.maxPrice) {
            isMatch = false;
        }

        // Check quantity constraint
        if (prefs.interests.minQuantity && crop.quantity < prefs.interests.minQuantity) {
            isMatch = false;
        }

        if (isMatch) {
            matchedBuyers.push({ buyer, preferences: prefs });
        }
    });

    return matchedBuyers;
}

// Create notification object
export function createNotification(buyer, crop, type) {
    return {
        id: Date.now() + Math.random(),
        buyerId: buyer.id,
        cropId: crop.id,
        type: type,
        timestamp: new Date().toISOString(),
        read: false,
        content: generateNotificationContent(crop, type),
        crop: crop,
        buyer: buyer
    };
}

// Generate notification content based on type
function generateNotificationContent(crop, type) {
    const baseInfo = {
        cropType: crop.cropType,
        quantity: crop.quantity,
        unit: crop.unit || 'quintals',
        price: crop.price,
        location: crop.location,
        farmerName: crop.farmerName || 'Farmer',
        farmerPhone: crop.farmerPhone || 'N/A'
    };

    switch (type) {
        case NOTIFICATION_TYPES.SMS:
            return `New listing: ${baseInfo.cropType}, ${baseInfo.quantity} ${baseInfo.unit}, ₹${baseInfo.price}/${baseInfo.unit} in ${baseInfo.location}. Contact: ${baseInfo.farmerPhone}. Visit krishidirect.com`;

        case NOTIFICATION_TYPES.WHATSAPP:
            return `🌾 *New Crop Alert!*\n\n*Crop:* ${baseInfo.cropType}\n*Quantity:* ${baseInfo.quantity} ${baseInfo.unit}\n*Price:* ₹${baseInfo.price}/${baseInfo.unit}\n*Location:* ${baseInfo.location}\n*Farmer:* ${baseInfo.farmerName}\n*Contact:* ${baseInfo.farmerPhone}\n\nView details: krishidirect.com/listing/${crop.id}`;

        case NOTIFICATION_TYPES.EMAIL:
            return {
                subject: `New ${baseInfo.cropType} listing in ${baseInfo.location}`,
                body: `A new crop listing matches your interests:\n\nCrop: ${baseInfo.cropType}\nQuantity: ${baseInfo.quantity} ${baseInfo.unit}\nPrice: ₹${baseInfo.price}/${baseInfo.unit}\nLocation: ${baseInfo.location}\n\nContact farmer: ${baseInfo.farmerPhone}`
            };

        case NOTIFICATION_TYPES.PUSH:
            return {
                title: `New ${baseInfo.cropType} Available`,
                body: `${baseInfo.quantity} ${baseInfo.unit} at ₹${baseInfo.price}/${baseInfo.unit} in ${baseInfo.location}`
            };

        default:
            return baseInfo;
    }
}

// Send notifications to matched buyers
export function sendNotifications(crop) {
    const matchedBuyers = matchCropWithBuyers(crop);
    const notifications = [];

    matchedBuyers.forEach(({ buyer, preferences }) => {
        // Send via enabled channels
        if (preferences.notificationChannels.sms) {
            const smsNotification = createNotification(buyer, crop, NOTIFICATION_TYPES.SMS);
            notifications.push(smsNotification);
        }

        if (preferences.notificationChannels.whatsapp) {
            const whatsappNotification = createNotification(buyer, crop, NOTIFICATION_TYPES.WHATSAPP);
            notifications.push(whatsappNotification);
        }

        if (preferences.notificationChannels.email) {
            const emailNotification = createNotification(buyer, crop, NOTIFICATION_TYPES.EMAIL);
            notifications.push(emailNotification);
        }

        if (preferences.notificationChannels.push) {
            const pushNotification = createNotification(buyer, crop, NOTIFICATION_TYPES.PUSH);
            notifications.push(pushNotification);
        }
    });

    // Save notifications to localStorage
    saveNotifications(notifications);

    return {
        sent: notifications.length,
        buyersNotified: matchedBuyers.length,
        notifications: notifications
    };
}

// Save notifications to localStorage
function saveNotifications(newNotifications) {
    const existing = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updated = [...existing, ...newNotifications];
    localStorage.setItem('notifications', JSON.stringify(updated));
}

// Get notifications for a buyer
export function getBuyerNotifications(buyerId) {
    const all = JSON.parse(localStorage.getItem('notifications') || '[]');
    return all.filter(n => n.buyerId === buyerId).sort((a, b) =>
        new Date(b.timestamp) - new Date(a.timestamp)
    );
}

// Get unread count for a buyer
export function getUnreadCount(buyerId) {
    const notifications = getBuyerNotifications(buyerId);
    return notifications.filter(n => !n.read).length;
}

// Mark notification as read
export function markAsRead(notificationId) {
    const all = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updated = all.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(updated));
}

// Mark all as read for a buyer
export function markAllAsRead(buyerId) {
    const all = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updated = all.map(n =>
        n.buyerId === buyerId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(updated));
}

// Offline upload queue management
export function addToUploadQueue(crop) {
    const queue = JSON.parse(localStorage.getItem('upload_queue') || '[]');
    const queueItem = {
        ...crop,
        queueId: Date.now(),
        status: 'pending',
        addedAt: new Date().toISOString()
    };
    queue.push(queueItem);
    localStorage.setItem('upload_queue', JSON.stringify(queue));
    return queueItem;
}

export function getUploadQueue() {
    return JSON.parse(localStorage.getItem('upload_queue') || '[]');
}

export function removeFromQueue(queueId) {
    const queue = getUploadQueue();
    const updated = queue.filter(item => item.queueId !== queueId);
    localStorage.setItem('upload_queue', JSON.stringify(updated));
}

export function processUploadQueue() {
    const queue = getUploadQueue();
    const processed = [];

    queue.forEach(item => {
        // Simulate upload
        const crops = JSON.parse(localStorage.getItem('crops') || '[]');
        const newCrop = {
            ...item,
            id: Date.now() + Math.random(),
            uploadedAt: new Date().toISOString()
        };
        crops.push(newCrop);
        localStorage.setItem('crops', JSON.stringify(crops));

        // Send notifications
        sendNotifications(newCrop);

        processed.push(item.queueId);
    });

    // Clear processed items
    processed.forEach(queueId => removeFromQueue(queueId));

    return processed.length;
}
