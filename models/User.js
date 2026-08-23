import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    phone: {
        type: String,
        required: [true, 'Please provide a phone number'],
        unique: true,
        maxlength: [10, 'Phone number cannot be more than 10 characters'],
    },
    role: {
        type: String,
        enum: ['farmer', 'buyer', 'admin'],
        default: 'farmer',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const UserReal = mongoose.models.User || mongoose.model('User', UserSchema);

const initializeMockUsers = () => {
    if (!global.mockUsers) {
        global.mockUsers = [
            {
                _id: 'mock-admin-id',
                id: 'mock-admin-id',
                name: 'Pranav',
                phone: '7204000250',
                role: 'admin',
                createdAt: new Date()
            },
            {
                _id: 'mock-farmer-id',
                id: 'mock-farmer-id',
                name: 'Ramesh Kumar',
                phone: '9999999999',
                role: 'farmer',
                createdAt: new Date()
            },
            {
                _id: 'mock-buyer-id',
                id: 'mock-buyer-id',
                name: 'BigBasket',
                phone: '8888888888',
                role: 'buyer',
                createdAt: new Date()
            }
        ];
    }
};

const UserMock = {
    findOne: async (query) => {
        initializeMockUsers();
        
        const found = global.mockUsers.find(user => {
            for (const key in query) {
                if (user[key] !== query[key]) {
                    return false;
                }
            }
            return true;
        });
        if (found) {
            found.id = found._id;
        }
        return found || null;
    },

    create: async (data) => {
        initializeMockUsers();
        
        const id = 'mock-user-' + Math.random().toString(36).substr(2, 9);
        const newUser = {
            _id: id,
            id: id,
            createdAt: new Date(),
            ...data
        };
        global.mockUsers.push(newUser);
        return newUser;
    },

    find: (query = {}) => {
        initializeMockUsers();
        
        let filtered = global.mockUsers.filter(user => {
            for (const key in query) {
                if (user[key] !== query[key]) {
                    return false;
                }
            }
            return true;
        }).map(user => {
            user.id = user._id;
            return user;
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
    },

    findByIdAndDelete: async (id) => {
        initializeMockUsers();
        
        const index = global.mockUsers.findIndex(u => u._id === id);
        if (index !== -1) {
            const deleted = global.mockUsers.splice(index, 1)[0];
            return deleted;
        }
        return null;
    }
};

const UserProxy = new Proxy(UserReal, {
    get(target, prop, receiver) {
        if (global.useMockDb) {
            return UserMock[prop];
        }
        return Reflect.get(target, prop, receiver);
    }
});

export default UserProxy;
