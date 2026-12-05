// Local browser state. Data is stored on this device in localStorage.
window.ClosetState = (() => {
    const savedNickname = localStorage.getItem('closet_nickname') || null;
    const savedApiKey = localStorage.getItem('closet_api_key') || null;
    const savedItems = JSON.parse(localStorage.getItem('closet_items') || '[]');

    const firebaseConfig = {
        apiKey: "AIzaSyDq_Z7w67s0LLMMomgPlNSdDbxtTWqegNU",
        authDomain: "wkfy20902.firebaseapp.com",
        databaseURL: "https://wkfy20902-default-rtdb.firebaseio.com",
        projectId: "wkfy20902",
        storageBucket: "wkfy20902.firebasestorage.app",
        messagingSenderId: "582312755417",
        appId: "1:582312755417:web:3c6dc9ba29f422d2e37ec8",
        measurementId: "G-7M8LCY52QQ"
    };

    const app = firebase.apps.length ? firebase.apps[0] : firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth(app);
    const db = firebase.firestore(app);
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const legacyClosetOwnerEmail = 'ksh09moon@gmail.com';

    return {
        currentUser: savedNickname,
        passwordValueInMemory: null,
        passwordMaskPreview: null,
        apiKey: savedApiKey,
        clothingItems: savedItems,
        confirmAction: null,
        firebaseConfig,
        db,
        auth,
        authReady: new Promise(resolve => auth.onAuthStateChanged(resolve)),
        provider,
        authUser: null,
        syncState: {
            initialized: false,
            ready: false,
            lastSyncedAt: null
        },
        getUserKey() {
            return this.authUser ? this.authUser.uid : (this.currentUser || 'guest');
        },
        getLocalItemsKey() {
            const userKey = this.getUserKey();
            return userKey && userKey !== 'guest' ? `closet_items_${userKey}` : 'closet_items';
        },
        saveLocalItems() {
            localStorage.setItem(this.getLocalItemsKey(), JSON.stringify(this.clothingItems));
        },
        async signInWithGoogle() {
            try {
                const result = await this.auth.signInWithPopup(this.provider);
                this.authUser = result.user;
                this.currentUser = this.authUser.displayName || this.authUser.email?.split('@')[0] || '사용자';
                localStorage.setItem('closet_nickname', this.currentUser);
                await this.loadUserData();
                return result;
            } catch (error) {
                console.error('Google sign in failed:', error);
                throw error;
            }
        },
        async getUsernameAuthEmail(username) {
            const normalized = username.trim().normalize('NFKC').toLowerCase();
            let first = 2166136261;
            let second = 2654435769;
            for (const character of normalized) {
                const code = character.codePointAt(0);
                first = Math.imul(first ^ code, 16777619) >>> 0;
                second = Math.imul(second ^ code, 2246822519) >>> 0;
            }
            const hash = first.toString(16).padStart(8, '0') + second.toString(16).padStart(8, '0');
            return `username-${hash}@${this.firebaseConfig.projectId}.firebaseapp.com`;
        },
        async signUpWithUsername(username, password) {
            const email = await this.getUsernameAuthEmail(username);
            const credential = await this.auth.createUserWithEmailAndPassword(email, password);
            await credential.user.updateProfile({ displayName: username.trim() });
            this.authUser = credential.user;
            this.currentUser = username.trim();
            this.passwordValueInMemory = password;
            this.passwordMaskPreview = password.slice(0, 2);
            localStorage.setItem('closet_nickname', this.currentUser);
            await this.loadUserData();
            return credential.user;
        },
        async signInWithUsername(username, password) {
            const email = await this.getUsernameAuthEmail(username);
            const credential = await this.auth.signInWithEmailAndPassword(email, password);
            this.authUser = credential.user;
            this.currentUser = credential.user.displayName || username.trim();
            this.passwordValueInMemory = password;
            this.passwordMaskPreview = password.slice(0, 2);
            localStorage.setItem('closet_nickname', this.currentUser);
            await this.loadUserData();
            return credential.user;
        },
        async signUpWithEmail(email, password, displayName) {
            const credential = await this.auth.createUserWithEmailAndPassword(email, password);
            if (displayName) await credential.user.updateProfile({ displayName });
            this.authUser = credential.user;
            this.currentUser = displayName || email.split('@')[0];
            localStorage.setItem('closet_nickname', this.currentUser);
            await this.loadUserData();
            return credential.user;
        },
        async signInWithEmail(email, password) {
            const credential = await this.auth.signInWithEmailAndPassword(email, password);
            this.authUser = credential.user;
            this.currentUser = credential.user.displayName || email.split('@')[0];
            localStorage.setItem('closet_nickname', this.currentUser);
            await this.loadUserData();
            return credential.user;
        },
        async signOut() {
            try {
                await this.auth.signOut();
                this.authUser = null;
                this.passwordValueInMemory = null;
                this.passwordMaskPreview = null;
                localStorage.removeItem('closet_nickname');
                this.currentUser = null;
            } catch (error) {
                console.error('Sign out failed:', error);
            }
        },
        async loadUserData() {
            const userKey = this.getUserKey();
            if (!userKey || userKey === 'guest') {
                this.clothingItems = JSON.parse(localStorage.getItem('closet_items') || '[]');
                this.syncState.ready = true;
                return;
            }

            const isLegacyOwner = (this.authUser?.email || '').toLowerCase() === legacyClosetOwnerEmail;
            const localKey = `closet_items_${userKey}`;
            const legacyItems = JSON.parse(localStorage.getItem('closet_items') || '[]');
            let ownerIds = JSON.parse(localStorage.getItem('closet_owner_item_ids') || '[]');
            if (!Array.isArray(ownerIds)) ownerIds = [];
            if (ownerIds.length === 0 && legacyItems.length > 0) {
                ownerIds = legacyItems.filter(item => item && item.id).map(item => String(item.id));
                localStorage.setItem('closet_owner_item_ids', JSON.stringify(ownerIds));
            }
            const ownerIdSet = new Set(ownerIds);
            const excludeOwnerCopies = items => isLegacyOwner ? items : items.filter(item => !item || !item.id || !ownerIdSet.has(String(item.id)));
            const rememberOwnerItems = items => {
                if (!isLegacyOwner) return;
                const ids = new Set(ownerIds);
                items.forEach(item => { if (item && item.id) ids.add(String(item.id)); });
                ownerIds = [...ids];
                localStorage.setItem('closet_owner_item_ids', JSON.stringify(ownerIds));
            };

            const docRef = this.db.collection('closets').doc(userKey);
            try {
                const snap = await docRef.get();
                const localItems = JSON.parse(localStorage.getItem(localKey) || '[]');
                if (snap.exists) {
                    const data = snap.data();
                    const cloudItems = Array.isArray(data.items) ? data.items : [];
                    const accountCloudItems = excludeOwnerCopies(cloudItems);
                    const accountLocalItems = excludeOwnerCopies(localItems);
                    const startingItems = isLegacyOwner && accountLocalItems.length === 0 ? [...accountLocalItems, ...legacyItems] : accountLocalItems;
                    const merged = new Map(accountCloudItems.filter(item => item && item.id).map(item => [String(item.id), item]));
                    startingItems.forEach(item => {
                        if (item && item.id && !merged.has(String(item.id))) merged.set(String(item.id), item);
                    });
                    this.clothingItems = [...merged.values()];
                    rememberOwnerItems(this.clothingItems);
                    this.saveLocalItems();
            if ((this.authUser?.email || '').toLowerCase() === legacyClosetOwnerEmail) {
                const ids = new Set(JSON.parse(localStorage.getItem('closet_owner_item_ids') || '[]'));
                this.clothingItems.forEach(item => { if (item && item.id) ids.add(String(item.id)); });
                localStorage.setItem('closet_owner_item_ids', JSON.stringify([...ids]));
            }
                    if (JSON.stringify(this.clothingItems) !== JSON.stringify(cloudItems)) await this.saveUserData();
                } else {
                    const startingItems = isLegacyOwner ? [...localItems, ...legacyItems] : localItems;
                    this.clothingItems = [...new Map(excludeOwnerCopies(startingItems).filter(item => item && item.id).map(item => [String(item.id), item])).values()];
                    rememberOwnerItems(this.clothingItems);
                    await this.saveUserData();
                }
            } catch (error) {
                console.warn('Firebase load failed, falling back to this account local data:', error);
                this.clothingItems = excludeOwnerCopies(JSON.parse(localStorage.getItem(localKey) || '[]'));
                if (isLegacyOwner && this.clothingItems.length === 0) this.clothingItems = legacyItems;
            } finally {
                this.syncState.ready = true;
            }
        },        async saveUserData() {
            const userKey = this.getUserKey();
            if (!userKey || userKey === 'guest') return;

            this.saveLocalItems();
            if ((this.authUser?.email || '').toLowerCase() === legacyClosetOwnerEmail) {
                const ids = new Set(JSON.parse(localStorage.getItem('closet_owner_item_ids') || '[]'));
                this.clothingItems.forEach(item => { if (item && item.id) ids.add(String(item.id)); });
                localStorage.setItem('closet_owner_item_ids', JSON.stringify([...ids]));
            }

            try {
                await this.db.collection('closets').doc(userKey).set({
                    user: this.currentUser,
                    items: this.clothingItems,
                    updatedAt: new Date().toISOString()
                }, { merge: true });
                this.syncState.lastSyncedAt = new Date().toISOString();
            } catch (error) {
                console.warn('Firebase save failed, local storage kept as backup:', error);
            }
        }
    };
})();
