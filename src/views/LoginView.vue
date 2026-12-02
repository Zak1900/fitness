<template>
  <div class="auth-layout">
    <div class="auth-photo" :style="{ backgroundImage: `url(${gymBg})` }">
      <div class="photo-overlay"></div>
    </div>

    <div class="auth-panel">
      <form class="auth-box" @submit.prevent="handleLogin">
        <h1 class="auth-title">Войти</h1>
        <p class="auth-subtitle">Пожалуйста, введите логин и пароль</p>

        <div :class="['input-group', { 'has-error': hasError, 'is-filled': phone.length > 0 }]">
          <span class="prefix">+992</span>
          <input
              v-model="phone"
              type="text"
              placeholder="00 000 00 00"
              maxlength="12"
              @input="hasError = false"
          />
        </div>

        <div :class="['input-group', { 'has-error': hasError, 'is-filled': password.length > 0 }]">
          <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Пароль"
              @input="hasError = false"
          />
          <button
              type="button"
              class="eye-btn"
              @click="showPassword = !showPassword"
              aria-label="Показать пароль"
          >
            {{ showPassword ? '🙈' : '👁' }}
          </button>
        </div>

        <label class="remember-row">
          <input v-model="remember" type="checkbox" />
          <span>Запомнить пароль</span>
        </label>

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button
            type="submit"
            :class="['submit-btn', { active: canSubmit }]"
            :disabled="!canSubmit || loading"
        >
          {{ loading ? 'Вход...' : 'Войти' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import gymBg from '../assets/Rectangle 2397.png';
import api from '../api';
import { store } from '../store';

export default {
  data() {
    return {
      gymBg,
      phone: '',
      password: '',
      remember: true,
      showPassword: false,
      hasError: false,
      errorMessage: '',
      loading: false,
    };
  },
  computed: {
    cleanPhone() {
      return this.phone.replace(/\D/g, '');
    },
    canSubmit() {
      return this.cleanPhone.length === 9 && this.password.trim().length >= 4;
    },
  },
  methods: {
    async handleLogin() {
      if (!this.canSubmit) return;
      this.loading = true;
      this.hasError = false;
      this.errorMessage = '';

      // Тестовый вход в админ-панель
      if (this.cleanPhone === '927367372' && this.password === '1234') {
        store.setAuth('demo-admin-token-927367372', {
          id: 1,
          name: 'Администратор MISSFITNESS',
          phone: '+992927367372',
          role: 'admin',
        });
        this.loading = false;
        this.$router.push('/dashboard');
        return;
      }

      // Попытка реального входа через API бэкенда
      try {
        const res = await api.post('/login', {
          phone: '+992' + this.cleanPhone,
          password: this.password,
        });
        store.setAuth(res.data.token, res.data.user);
        this.$router.push('/dashboard');
      } catch (err) {
        this.hasError = true;
        this.errorMessage =
            err.response?.data?.message || 'Неверный логин или пароль. Попробуйте еще раз';
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  background: #0d0e0d;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
}

.auth-layout input,
.auth-layout button {
  font-family: inherit;
}

.auth-photo {
  position: relative;
  background-size: cover;
  background-position: left center;
  background-repeat: no-repeat;
  filter: brightness(1.06) contrast(1.05);
}

.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(13, 14, 13, 0.05), rgba(13, 14, 13, 0.18));
}
.auth-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.auth-box {
  width: 100%;
  max-width: 380px;
}

.auth-title {
  margin: 0 0 8px;
  font-size: 30px;
  font-weight: 700;
  color: #c8ff00;
}

.auth-subtitle {
  margin: 0 0 28px;
  font-size: 13px;
  color: #8c8f8c;
}

.input-group {
  display: flex;
  align-items: center;
  background: #141614;
  border: 1px solid #3c422c;
  border-radius: 10px;
  padding: 0 14px;
  height: 48px;
  margin-bottom: 14px;
  transition: border-color 0.2s;
}

.input-group:focus-within,
.input-group.is-filled {
  border-color: #c8ff00;
}

.input-group.has-error {
  border-color: #ef4444;
}

.prefix {
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  margin-right: 10px;
  padding-right: 10px;
  border-right: 1px solid #2b2e2b;
}

.input-group input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 14px;
}

.input-group input::placeholder {
  color: #6b6e6b;
}

.eye-btn {
  background: none;
  border: none;
  color: #8c8f8c;
  cursor: pointer;
  font-size: 15px;
}

.remember-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #9ca3af;
  margin: 4px 0 16px;
  cursor: pointer;
}

.remember-row input {
  accent-color: #c8ff00;
}

.error-text {
  color: #ef4444;
  font-size: 12px;
  margin: -6px 0 14px;
}

.submit-btn {
  width: 100%;
  height: 46px;
  border: none;
  border-radius: 10px;
  background: #464846;
  color: #9ca3af;
  font-size: 14px;
  font-weight: 600;
  cursor: not-allowed;
  transition: all 0.2s;
}

.submit-btn.active {
  background: #c8ff00;
  color: #0d0e0d;
  cursor: pointer;
}

@media (max-width: 860px) {
  .auth-layout {
    grid-template-columns: 1fr;
  }
  .auth-photo {
    display: none;
  }
}
</style>