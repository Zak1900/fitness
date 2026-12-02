import { reactive } from 'vue';

export const store = reactive({
    token: localStorage.getItem('fitness_token') || null,
    user: JSON.parse(localStorage.getItem('fitness_user') || 'null'),

    setAuth(token, user) {
        this.token = token;
        this.user = user;
        localStorage.setItem('fitness_token', token);
        localStorage.setItem('fitness_user', JSON.stringify(user));
    },

    clearAuth() {
        this.token = null;
        this.user = null;
        localStorage.removeItem('fitness_token');
        localStorage.removeItem('fitness_user');
    },
});