import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
    sender: {
        type: String, // Phone number or User ID
        required: true,
    },
    receiver: {
        type: String, // Phone number or User ID
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    read: {
        type: Boolean,
        default: false
    }
});

const MessageReal = mongoose.models.Message || mongoose.model('Message', MessageSchema);

const MessageMock = {
    create: async (data) => {
        if (!global.mockMessages) {
            global.mockMessages = [];
        }
        
        const id = 'mock-msg-' + Math.random().toString(36).substr(2, 9);
        const newMessage = {
            _id: id,
            id: id,
            timestamp: new Date(),
            read: false,
            ...data
        };
        global.mockMessages.push(newMessage);
        return newMessage;
    },

    find: (query = {}) => {
        if (!global.mockMessages) {
            global.mockMessages = [];
        }
        
        let filtered = global.mockMessages.filter(msg => {
            if (query.$or) {
                return query.$or.some(clause => {
                    for (const key in clause) {
                        if (msg[key] !== clause[key]) {
                            return false;
                        }
                    }
                    return true;
                });
            }
            
            for (const key in query) {
                if (msg[key] !== query[key]) {
                    return false;
                }
            }
            return true;
        }).map(msg => {
            msg.id = msg._id;
            return msg;
        });
        
        const chain = {
            sort(sortCriteria) {
                const sorted = [...filtered].sort((a, b) => {
                    for (const key in sortCriteria) {
                        const direction = sortCriteria[key];
                        if (a[key] < b[key]) return direction === -1 ? 1 : -1;
                        if (a[key] > b[key]) return direction === -1 ? -1 : 1;
                    }
                    return 0;
                });
                chain.then = (resolve) => resolve(sorted);
                return chain;
            },
            then(resolve) {
                resolve(filtered);
            }
        };
        
        return chain;
    }
};

const MessageProxy = new Proxy(MessageReal, {
    get(target, prop, receiver) {
        if (global.useMockDb) {
            return MessageMock[prop];
        }
        return Reflect.get(target, prop, receiver);
    }
});

export default MessageProxy;
