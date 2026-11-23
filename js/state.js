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

    return {
        currentUser: savedNickname,
        apiKey: savedApiKey,
        clothingItems: savedItems,
        confirmAction: null,
        firebaseConfig,
        db,
        auth,
        provider: new firebase.auth.GoogleAuthProvider(),
        authUser: null,
        syncState: {
            initialized: false,
            ready: false,
            lastSyncedAt: null
        },
        getUserKey() {
            return this.authUser ? this.authUser.uid : (this.currentUser || 'guest');
        },
        saveLocalItems() {
            localStorage.setItem('closet_items', JSON.stringify(this.clothingItems));
        },
        async signInWithGoogle() {
            try {
                const result = await this.auth.signInWithPopup(this.provider);
                this.authUser = result.user;
                this.currentUser = this.authUser.displayName || this.authUser.email?.split('@')[0] || '?ъ슜??;
                localStorage.setItem('closet_nickname', this.currentUser);
                return result.user;
            } catch (error) {
                console.error('Google sign in failed:', error);
                throw error;
            }
        },
        async signOut() {
            try {
                await this.auth.signOut();
                this.authUser = null;
                localStorage.removeItem('closet_nickname');
                this.currentUser = null;
            } catch (error) {
                console.error('Sign out failed:', error);
            }
        },
        async loadUserData() {
            const userKey = this.getUserKey();
            if (!userKey || userKey === 'guest') {
                this.syncState.ready = true;
                return;
            }

            const docRef = this.db.collection('closets').doc(userKey);
            try {
                const snap = await docRef.get();
                if (snap.exists) {
                    const data = snap.data();
                    this.clothingItems = Array.isArray(data.items) ? data.items : [];
                    this.saveLocalItems();
                } else {
                    this.clothingItems = JSON.parse(localStorage.getItem('closet_items') || '[]');
                    await this.saveUserData();
                }
            } catch (error) {
                console.warn('Firebase load failed, falling back to local data:', error);
                this.clothingItems = JSON.parse(localStorage.getItem('closet_items') || '[]');
            } finally {
                this.syncState.ready = true;
            }
        },
        async saveUserData() {
            const userKey = this.getUserKey();
            if (!userKey || userKey === 'guest') return;

            this.saveLocalItems();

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

