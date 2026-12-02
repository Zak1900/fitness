<template>
  <div class="crm-page container-fluid py-3 px-3 px-md-4">
    <!-- Экран «Абонемент» -->
    <SubscriptionView
        v-if="activeTab === 'dashboard' && showSubscription"
        @back="showSubscription = false"
    />

    <!-- Основной интерфейс CRM -->
    <template v-else>
      <!-- Верхняя навигация -->
      <header class="topbar container d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div class="brand">FITNESS</div>

        <nav class="nav-list d-flex flex-wrap align-items-center gap-1">
          <button
              v-for="tab in navTabs"
              :key="tab.key"
              type="button"
              :class="['nav-btn', { active: activeTab === tab.key }]"
              @click="selectTab(tab.key)"
          >
            {{ tab.label }}
          </button>
        </nav>

        <div class="top-controls d-flex align-items-center gap-2">
         <!-- <button
              type="button"
              class="chip-btn d-none d-xl-inline-block"
              @click="hasData = !hasData"
              title="Переключить пустые значения и данные"
          >
            {{ hasData ? 'Данные: есть' : 'Данные: 0' }}
          </button>
          -->

          <!-- Иконка человечка в круге -->
          <button
              type="button"
              class="icon-btn rounded-circle"
              @click="hasData = !hasData"
              title="Профиль / переключить тестовые данные"
              aria-label="Профиль"
          >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
              <path d="M20 21a8 8 0 0 0-16 0" />
              <circle cx="12" cy="8" r="4" />
            </svg>
          </button>

          <!-- Иконка выйти в квадратной рамке -->
          <button
              type="button"
              class="icon-btn icon-btn--square"
              @click="logout"
              title="Выйти"
              aria-label="Выйти"
          >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </header>

      <!-- Заголовок страницы и кнопка фильтра -->
      <div class="container px-0 mb-4">
        <div class="page-head d-flex align-items-center justify-content-between gap-2">
          <h1 class="page-title m-0">{{ currentTabTitle }}</h1>
          <button
              type="button"
              class="filter-icon-btn"
              @click="openFilterModal"
              :title="`Период: ${activePeriodLabel} (${selectedDay}.10)`"
              aria-label="Фильтр периода"
          >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
              <circle cx="9" cy="6" r="2" fill="#181c14" />
              <circle cx="15" cy="12" r="2" fill="#181c14" />
              <circle cx="10" cy="18" r="2" fill="#181c14" />
            </svg>
          </button>
        </div>
      </div>

      <div class="container px-0">
        <template v-if="activeTab === 'dashboard'">
          <!-- Верхний ряд KPI -->
          <section class="row g-3 mb-3">
            <div class="col-12 col-md-6">
              <article
                  class="card kpi-card clickable h-100"
                  @click="showSubscription = true"
                  title="Открыть раздел Абонемент"
              >
                <div class="card-label">Продажа</div>
                <div class="d-flex align-items-end justify-content-between gap-3">
                  <div>
                    <div class="kpi-num">{{ kpi.sales }}</div>
                    <span class="badge-trend positive" v-if="hasData">↑ 15% от предыдущего периода</span>
                    <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
                  </div>
                  <svg viewBox="0 0 140 56" class="spark">
                    <defs>
                      <linearGradient id="limeGrad1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#c8ff00" stop-opacity="0.32" />
                        <stop offset="100%" stop-color="#c8ff00" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                        d="M4 46 C 32 44, 48 18, 76 26 C 98 32, 114 12, 136 8 L 136 52 L 4 52 Z"
                        fill="url(#limeGrad1)"
                    />
                    <path
                        d="M4 46 C 32 44, 48 18, 76 26 C 98 32, 114 12, 136 8"
                        fill="none"
                        stroke="#c8ff00"
                        stroke-width="2.5"
                        stroke-linecap="round"
                    />
                  </svg>
                </div>
              </article>
            </div>

            <div class="col-12 col-md-6">
              <article class="card kpi-card h-100">
                <div class="card-label">Выручка</div>
                <div class="d-flex align-items-end justify-content-between gap-3">
                  <div>
                    <div class="kpi-num">{{ kpi.revenue }} TJS</div>
                    <span class="badge-trend positive" v-if="hasData">↑ 18% от предыдущего периода</span>
                    <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
                  </div>
                  <svg viewBox="0 0 140 56" class="spark">
                    <defs>
                      <linearGradient id="limeGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#c8ff00" stop-opacity="0.32" />
                        <stop offset="100%" stop-color="#c8ff00" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                        d="M4 44 C 28 26, 54 36, 82 18 C 104 6, 120 14, 136 6 L 136 52 L 4 52 Z"
                        fill="url(#limeGrad2)"
                    />
                    <path
                        d="M4 44 C 28 26, 54 36, 82 18 C 104 6, 120 14, 136 6"
                        fill="none"
                        stroke="#c8ff00"
                        stroke-width="2.5"
                        stroke-linecap="round"
                    />
                  </svg>
                </div>
              </article>
            </div>
          </section>

          <!-- Второй ряд KPI -->
          <section class="row g-3 mb-3">
            <div class="col-12 col-md-6 col-lg-4">
              <article class="card kpi-card h-100">
                <div class="card-label">Пользователи iOS</div>
                <div class="kpi-num">{{ kpi.ios }}</div>
                <span class="badge-trend positive" v-if="hasData">↑ 10% от предыдущего периода</span>
                <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
              </article>
            </div>

            <div class="col-12 col-md-6 col-lg-4">
              <article class="card kpi-card h-100">
                <div class="card-label">Пользователи Android</div>
                <div class="kpi-num">{{ kpi.android }}</div>
                <span class="badge-trend positive" v-if="hasData">↑ 9% от предыдущего периода</span>
                <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
              </article>
            </div>

            <div class="col-12 col-md-6 col-lg-4">
              <article class="card kpi-card h-100">
                <div class="card-label">Мужчины</div>
                <div class="kpi-num">{{ kpi.men }}</div>
                <span class="badge-trend positive" v-if="hasData">↑ 5% от предыдущего периода</span>
                <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
              </article>
            </div>
          </section>

          <!-- Карточка Женщины -->
          <section class="row g-4 mb-7">
            <div class="col-12 col-md-6 col-lg-4">
              <article class="card kpi-card h-100">
                <div class="card-label">Женщины</div>
                <div class="kpi-num">{{ kpi.women }}</div>
                <span class="badge-trend positive" v-if="hasData">↑ 12% от предыдущего периода</span>
                <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
              </article>
            </div>
          </section>

          <!-- Многолинейный график продаж и категорий -->
          <section class="card chart-card mb-4">
            <div class="legend-row d-flex flex-wrap gap-3 mb-3">
              <button
                  v-for="series in legendItems"
                  :key="series.key"
                  type="button"
                  :class="['legend-item', { muted: !visibleSeries[series.key] }]"
                  @click="visibleSeries[series.key] = !visibleSeries[series.key]"
              >
                <span class="dot" :style="{ background: series.color }"></span>
                <span>{{ series.label }}</span>
              </button>
            </div>

            <svg viewBox="0 0 900 220" class="multi-chart w-100 h-auto d-block">
              <line x1="40" y1="30" x2="880" y2="30" class="grid-line" />
              <line x1="40" y1="75" x2="880" y2="75" class="grid-line" />
              <line x1="40" y1="120" x2="880" y2="120" class="grid-line" />
              <line x1="40" y1="165" x2="880" y2="165" class="grid-line" />

              <template v-if="hasData">
                <path
                    v-if="visibleSeries.subscription"
                    d="M40 155 Q 180 95, 320 110 T 600 68 T 880 42"
                    fill="none"
                    stroke="#c8ff00"
                    stroke-width="2.5"
                />
                <path
                    v-if="visibleSeries.group"
                    d="M40 165 Q 200 130, 360 135 T 640 92 T 880 78"
                    fill="none"
                    stroke="#3b82f6"
                    stroke-width="2"
                />
                <path
                    v-if="visibleSeries.individual"
                    d="M40 172 Q 210 145, 380 120 T 660 115 T 880 96"
                    fill="none"
                    stroke="#f97316"
                    stroke-width="2"
                />
                <path
                    v-if="visibleSeries.users"
                    d="M40 178 Q 220 158, 400 150 T 680 132 T 880 125"
                    fill="none"
                    stroke="#ef4444"
                    stroke-width="2"
                />
                <path
                    v-if="visibleSeries.services"
                    d="M40 182 Q 240 168, 420 160 T 700 148 T 880 140"
                    fill="none"
                    stroke="#a855f7"
                    stroke-width="2"
                />
              </template>

              <g class="axis-labels">
                <text v-for="(d, idx) in daysAxis" :key="d" :x="45 + idx * 32" y="205">
                  {{ d }}
                </text>
              </g>
            </svg>
          </section>

          <!-- Нагруженность зала -->
          <section class="card load-card mb-7">
            <h2 class="section-title">Нагруженность зала</h2>

            <div class="d-flex flex-wrap gap-4 gap-md-5 mb-3">
              <div>
                <div class="load-val">{{ hasData ? '08:00' : '00:00' }}</div>
                <div class="load-sub">Мин. нагруженность</div>
              </div>
              <div>
                <div class="load-val">{{ hasData ? '15:00' : '00:00' }}</div>
                <div class="load-sub">Сред. нагруженность</div>
              </div>
              <div>
                <div class="load-val accent">{{ hasData ? '13:00' : '00:00' }}</div>
                <div class="load-sub">Пиковое время</div>
              </div>
            </div>

            <svg viewBox="0 0 900 150" class="load-chart w-100 h-auto d-block">
              <defs>
                <linearGradient id="loadFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c8ff00" stop-opacity="0.25" />
                  <stop offset="100%" stop-color="#c8ff00" stop-opacity="0" />
                </linearGradient>
              </defs>
              <path
                  v-if="hasData"
                  d="M40 115 C 140 115, 190 45, 290 65 C 390 85, 450 25, 560 40 C 670 55, 760 95, 880 70 L 880 125 L 40 125 Z"
                  fill="url(#loadFill)"
              />
              <path
                  v-if="hasData"
                  d="M40 115 C 140 115, 190 45, 290 65 C 390 85, 450 25, 560 40 C 670 55, 760 95, 880 70"
                  fill="none"
                  stroke="#c8ff00"
                  stroke-width="2.5"
              />
              <line x1="40" y1="125" x2="880" y2="125" class="grid-line" />
            </svg>
          </section>

          <!-- Расписание -->
          <section class="card schedule-card">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="section-title m-0">Расписание</h2>
              <button type="button" class="link-btn" @click="selectAllTrainers">
                {{ selectedTrainers.length === trainers.length ? 'Снять выбор' : 'Выбрать все' }}
              </button>
            </div>

            <div class="row g-3">
              <div class="col-12 col-lg-8 col-xl-9">
                <div class="table-responsive">
                  <table class="schedule-table w-100">
                    <thead>
                    <tr>
                      <th>Время</th>
                      <th v-for="col in scheduleDays" :key="col.date">
                        <div>{{ col.day }}</div>
                        <small>{{ col.date }}</small>
                      </th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="time in timeSlots" :key="time">
                      <td class="time-cell">{{ time }}</td>
                      <td v-for="col in scheduleDays" :key="col.date + time" class="slot-cell">
                        <div
                            v-if="hasData && time === '10:00' && col.date === '11'"
                            class="course-pill"
                        >
                          Курс групповой
                        </div>
                      </td>
                    </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="col-12 col-lg-4 col-xl-3">
                <aside class="trainers-panel h-100">
                  <div class="trainers-title">Тренеры</div>
                  <label
                      v-for="trainer in trainers"
                      :key="trainer.id"
                      class="trainer-row"
                  >
                    <input
                        v-model="selectedTrainers"
                        type="checkbox"
                        :value="trainer.id"
                    />
                    <span class="avatar">{{ trainer.initials }}</span>
                    <span class="trainer-name">{{ trainer.name }}</span>
                  </label>

                  <div class="schedule-actions d-grid gap-2 mt-auto pt-2">
                    <button type="button" class="btn-secondary" @click="notify('Курс выбран для переноса')">
                      Перенести курс
                    </button>
                    <button type="button" class="btn-primary" @click="notify('Все курсы перенесены')">
                      Перенести все курсы
                    </button>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </template>

        <!-- Раздел «Клиенты» и заглушка для остальных вкладок -->
        <ClientsView v-else-if="activeTab === 'clients'" :has-data="hasData" />
        <section v-else class="card empty-section">
          <h2 class="h5 fw-bold mb-2">{{ currentTabTitle }}</h2>
          <p class="m-0">Раздел готов к наполнению данными и подключению API.</p>
        </section>
      </div>
    </template>

    <!-- Модалка фильтра периода и календаря -->
    <div v-if="showFilterModal" class="modal-backdrop" @click.self="showFilterModal = false">
      <div class="modal-box">
        <div class="text-center mb-3">
          <span class="modal-title">‹ Октябрь ›</span>
        </div>

        <div class="period-tabs">
          <button
              v-for="p in periods"
              :key="p.key"
              type="button"
              :class="['period-btn', { active: draftPeriod === p.key }]"
              @click="draftPeriod = p.key"
          >
            {{ p.label }}
          </button>
        </div>

        <div class="calendar-weekdays">
          <span v-for="wd in weekdays" :key="wd">{{ wd }}</span>
        </div>

        <div class="calendar-days">
          <button
              v-for="day in calendarDays"
              :key="day"
              type="button"
              :class="['cal-day', { selected: draftDay === day }]"
              @click="draftDay = day"
          >
            {{ day }}
          </button>
        </div>

        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="btn-secondary" @click="showFilterModal = false">Отмена</button>
          <button type="button" class="btn-primary" @click="applyPeriod">Сохранить</button>
        </div>
      </div>
    </div>

    <div v-if="toastMessage" class="toast-box">{{ toastMessage }}</div>
  </div>
</template>

<script>
import { store } from '../../store.js';
import SubscriptionView from './SubscriptionView.vue';
import ClientsView from './ClientsView.vue';

export default {
  name: 'DashboardView',
  components: {
    SubscriptionView,
    ClientsView,
  },
  data() {
    return {
      activeTab: 'dashboard',
      showSubscription: false,
      hasData: true,
      showFilterModal: false,
      activePeriod: 'month',
      draftPeriod: 'month',
      selectedDay: 7,
      draftDay: 7,
      toastMessage: '',
      navTabs: [
        { key: 'dashboard', label: 'Главная' },
        { key: 'clients', label: 'Клиенты' },
        { key: 'staff', label: 'Персонал' },
        { key: 'services', label: 'Услуги' },
        { key: 'mailings', label: 'Рассылки' },
        { key: 'management', label: 'Управление' },
        { key: 'finance', label: 'Финансы' },
        { key: 'lockers', label: 'Шкафчики' },
        { key: 'products', label: 'Продукты' },
      ],
      periods: [
        { key: 'week', label: 'Неделя' },
        { key: 'month', label: 'Месяц' },
        { key: 'year', label: 'Год' },
        { key: 'custom', label: 'Период' },
      ],
      weekdays: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
      calendarDays: Array.from({ length: 31 }, (_, i) => i + 1),
      legendItems: [
        { key: 'subscription', label: 'Абонемент', color: '#c8ff00' },
        { key: 'group', label: 'Курсы (групповые)', color: '#3b82f6' },
        { key: 'individual', label: 'Курсы (индивидуальные)', color: '#f97316' },
        { key: 'users', label: 'Новые пользователи', color: '#ef4444' },
        { key: 'services', label: 'Услуги', color: '#a855f7' },
      ],
      visibleSeries: {
        subscription: true,
        group: true,
        individual: true,
        users: true,
        services: true,
      },
      daysAxis: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31],
      timeSlots: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'],
      scheduleDays: [
        { day: 'Пн', date: '9' },
        { day: 'Вт', date: '10' },
        { day: 'Ср', date: '11' },
        { day: 'Чт', date: '12' },
        { day: 'Пт', date: '13' },
        { day: 'Сб', date: '14' },
        { day: 'Вс', date: '15' },
      ],
      trainers: [
        { id: 1, name: 'Азиза Рахимова', initials: 'АР' },
        { id: 2, name: 'Рахима Гафурова', initials: 'РГ' },
        { id: 3, name: 'Мунира Камалова', initials: 'МК' },
      ],
      selectedTrainers: [1, 2],
    };
  },
  computed: {
    currentTabTitle() {
      return this.navTabs.find((t) => t.key === this.activeTab)?.label || 'Главная';
    },
    activePeriodLabel() {
      return this.periods.find((p) => p.key === this.activePeriod)?.label || 'Месяц';
    },
    kpi() {
      if (!this.hasData) {
        return {
          sales: '0',
          revenue: '0',
          ios: '0',
          android: '0',
          men: '0',
          women: '0',
        };
      }
      return {
        sales: '15000',
        revenue: '122 523',
        ios: '35620',
        android: '35620',
        men: '11465',
        women: '35620',
      };
    },
  },
  methods: {
    selectTab(key) {
      this.activeTab = key;
      this.showSubscription = false;
    },
    openFilterModal() {
      this.draftPeriod = this.activePeriod;
      this.draftDay = this.selectedDay;
      this.showFilterModal = true;
    },
    applyPeriod() {
      this.activePeriod = this.draftPeriod;
      this.selectedDay = this.draftDay;
      this.showFilterModal = false;
      this.notify(`Применён фильтр: ${this.activePeriodLabel}, ${this.selectedDay} окт`);
    },
    selectAllTrainers() {
      if (this.selectedTrainers.length === this.trainers.length) {
        this.selectedTrainers = [];
      } else {
        this.selectedTrainers = this.trainers.map((t) => t.id);
      }
    },
    notify(msg) {
      this.toastMessage = msg;
      setTimeout(() => {
        if (this.toastMessage === msg) this.toastMessage = '';
      }, 2500);
    },
    logout() {
      store.clearAuth();
      this.$router.push('/login');
    },
  },
};
</script>

<style scoped>
.crm-page {
  min-height: 100vh;
  max-width: 100%;
  overflow-x: clip;
  background: #0c0d0c;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
}

.topbar.container {
  background: #161816;
  border: 1px solid #242724;
  border-radius: 14px;
  padding: 10px 18px;
  min-width: 0;
}

.brand {
  font-weight: 800;
  font-size: 17px;
  letter-spacing: 0.05em;
  color: #c8ff00;
}

.nav-btn {
  background: transparent;
  border: none;
  color: #9ca3af;
  font-size: 13px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}

.nav-btn.active,
.nav-btn:hover {
  background: #232722;
  color: #ffffff;
}

.chip-btn {
  background: #1c1f1c;
  border: 1px solid #2b2f2b;
  color: #d1d5db;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  cursor: pointer;
}

.icon-btn {
  background: transparent;
  border: 1px solid #2b2f2b;
  color: #d1d5db;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-btn.rounded-circle {
  border-radius: 50%;
}

.icon-btn--square {
  border-radius: 8px;
}

.icon-btn:hover {
  background: #232722;
  border-color: #c8ff00;
  color: #ffffff;
}

.icon-btn:hover {
  background: #232722;
  border-color: #2f332f;
  color: #ffffff;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
}

.filter-icon-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: #191d14;
  border: 1px solid #2e381f;
  color: #c8ff00;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.filter-icon-btn:hover {
  background: #222918;
  border-color: #c8ff00;
}

.card {
  background: #141614;
  border: 1px solid #222522;
  border-radius: 16px;
  padding: 70px;
  color: #ffffff;
  min-width: 0;
}

.kpi-card.clickable {
  cursor: pointer;
  transition: border-color 0.2s;
}

.kpi-card.clickable:hover {
  border-color: #c8ff00;
}

.card-label {
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 18px;
}

.kpi-num {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 14px;
}

.spark {
  width: 130px;
  height: 52px;
  flex-shrink: 0;
}

.badge-trend {
  display: inline-block;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 6px;
}

.badge-trend.positive {
  background: rgba(34, 197, 94, 0.14);
  color: #4ade80;
}

.badge-trend.neutral {
  background: #1f221f;
  color: #6b7280;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: transparent;
  border: none;
  color: #d1d5db;
  font-size: 12px;
  cursor: pointer;
}

.legend-item.muted {
  opacity: 0.4;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.grid-line {
  stroke: #232623;
  stroke-width: 1;
}

.axis-labels text {
  fill: #6b7280;
  font-size: 11px;
}

.section-title {
  margin: 0 0 20px;
  font-size: 18px;
  font-weight: 600;
}

.load-val {
  font-size: 20px;
  font-weight: 700;
}

.load-val.accent {
  color: #c8ff00;
}

.load-sub {
  font-size: 12px;
  color: #9ca3af;
}

.link-btn {
  background: none;
  border: none;
  color: #c8ff00;
  font-size: 12px;
  cursor: pointer;
}

.schedule-table {
  border-collapse: collapse;
  font-size: 12px;
}

.schedule-table th,
.schedule-table td {
  border: 1px solid #222522;
  padding: 8px;
  text-align: center;
}

.schedule-table th small {
  color: #9ca3af;
}

.time-cell {
  color: #9ca3af;
  white-space: nowrap;
}

.slot-cell {
  min-width: 72px;
  height: 36px;
}

.course-pill {
  background: rgba(200, 255, 0, 0.16);
  border: 1px solid #c8ff00;
  color: #c8ff00;
  border-radius: 6px;
  padding: 3px 6px;
  font-size: 11px;
}

.trainers-panel {
  background: #101210;
  border: 1px solid #222522;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trainers-title {
  font-size: 14px;
  font-weight: 600;
}

.trainer-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
}

.trainer-row input {
  accent-color: #c8ff00;
}

.avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #242823;
  color: #c8ff00;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background: #c8ff00;
  color: #0c0d0c;
  border: none;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary {
  background: #232623;
  color: #ffffff;
  border: 1px solid #323632;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 12px;
  cursor: pointer;
}

.empty-section {
  color: #9ca3af;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal-box {
  background: #161816;
  border: 1px solid #2b2f2b;
  border-radius: 14px;
  padding: 20px;
  width: 340px;
  max-width: calc(100vw - 24px);
}

.modal-title {
  font-size: 15px;
  font-weight: 600;
}

.period-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-bottom: 14px;
}

.period-btn {
  background: #101210;
  border: 1px solid #262926;
  color: #d1d5db;
  padding: 7px 4px;
  border-radius: 8px;
  font-size: 11px;
  cursor: pointer;
}

.period-btn.active {
  background: #c8ff00;
  color: #0c0d0c;
  border-color: #c8ff00;
  font-weight: 600;
}

.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-size: 11px;
  color: #6b7280;
  margin-bottom: 6px;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 16px;
}

.cal-day {
  background: transparent;
  border: none;
  color: #d1d5db;
  height: 30px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}

.cal-day:hover {
  background: #232722;
}

.cal-day.selected {
  background: #c8ff00;
  color: #0c0d0c;
  font-weight: 700;
}

.toast-box {
  position: fixed;
  right: 24px;
  bottom: 24px;
  background: #1a1d1a;
  border: 1px solid #c8ff00;
  color: #ffffff;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 13px;
  z-index: 60;
}


.chart-card,
.load-card,
.schedule-card {
  margin-top: 70px;
}
</style>