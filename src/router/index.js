import { createRouter, createWebHistory } from 'vue-router';
import { store } from '../store';
import LoginView from '../views/LoginView.vue';
import DashboardView from '../views/admin/DashboardView.vue';

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', name: 'Login', component: LoginView, meta: { guestOnly: true } },
    { path: '/dashboard', name: 'Dashboard', component: DashboardView, meta: { requiresAuth: true } },
    { path: '/:pathMatch(.*)*', redirect: '/login' },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !store.token) {
        return '/login';
    }
    if (to.meta.guestOnly && store.token) {
        return '/dashboard';
    }
});

export default router;