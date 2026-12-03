<template>
  <div class="crm-page py-3 px-3 px-md-4">
    <!-- Экран «Абонемент» -->
    <SubscriptionView
        v-if="activeTab === 'dashboard' && showSubscription"
        @back="showSubscription = false"
    />

    <!-- Основной интерфейс  -->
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

      <!-- Основной контейнер страницы -->
      <main class="container main-container">
        <!-- Заголовок страницы и кнопка фильтра -->
        <div class="page-head d-flex align-items-center justify-content-between gap-2 mb-4">
          <h1 v-if="activeTab !== 'clients'" class="page-title m-0">{{ currentTabTitle }}</h1>
          <button
              v-if="activeTab !== 'clients'"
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

        <template v-if="activeTab === 'dashboard'">
          <!-- Верхний ряд KPI -->
          <section class="row g-3 mb-3 kpi-top-group">
            <div class="col-12 col-md-6">
              <article
                  class="card kpi-card clickable h-100"
                  @click="showSubscription = true"
                  title="Открыть раздел Абонемент"
              >
                <div class="card-label">Продажа</div>
                <div class="kpi-row d-flex align-items-center justify-content-between gap-3">
                  <div class="kpi-left">
                    <div class="kpi-num">{{ kpi.sales }}</div>
                    <span class="badge-trend positive" v-if="hasData">↑ 15% от предыдущего периода</span>
                    <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
                  </div>
                  <svg viewBox="0 0 152 115" class="spark">
                    <defs>
                      <linearGradient id="figmaGreenGrad1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#57DB41" stop-opacity="0.45" />
                        <stop offset="100%" stop-color="#57DB41" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                        d="M4 86 C 36 82, 54 32, 88 42 C 116 50, 134 26, 148 10 L 148 110 L 4 110 Z"
                        fill="url(#figmaGreenGrad1)"
                    />
                    <path
                        d="M4 86 C 36 82, 54 32, 88 42 C 116 50, 134 26, 148 10"
                        fill="none"
                        stroke="#57DB41"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                  </svg>
                </div>
              </article>
            </div>

            <div class="col-12 col-md-6">
              <article class="card kpi-card h-100">
                <div class="card-label">Выручка</div>
                <div class="kpi-row d-flex align-items-center justify-content-between gap-3">
                  <div class="kpi-left">
                    <div class="kpi-num">{{ kpi.revenue }} TJS</div>
                    <span class="badge-trend positive" v-if="hasData">↑ 18% от предыдущего периода</span>
                    <span class="badge-trend neutral" v-else>↑↓ 0% от предыдущего периода</span>
                  </div>
                  <svg viewBox="0 0 152 115" class="spark">
                    <defs>
                      <linearGradient id="figmaGreenGrad2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#57DB41" stop-opacity="0.45" />
                        <stop offset="100%" stop-color="#57DB41" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                        d="M4 88 C 34 52, 62 66, 94 38 C 118 18, 134 44, 148 12 L 148 110 L 4 110 Z"
                        fill="url(#figmaGreenGrad2)"
                    />
                    <path
                        d="M4 88 C 34 52, 62 66, 94 38 C 118 18, 134 44, 148 12"
                        fill="none"
                        stroke="#57DB41"
                        stroke-width="2"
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
            <div class="load-top d-flex flex-wrap align-items-start justify-content-between gap-4 mb-3">
              <h2 class="load-title m-0">Загруженность зала</h2>

              <div class="load-metrics d-flex flex-wrap gap-4 gap-md-5">
                <div class="load-metric-box">
                  <div class="load-val">{{ hasData ? '08:00' : '00:00' }}</div>
                  <div class="load-sub">Мин. нагруженность</div>
                </div>
                <div class="load-metric-box">
                  <div class="load-val">{{ hasData ? '15:00' : '00:00' }}</div>
                  <div class="load-sub">Сред. нагруженность</div>
                </div>
                <div class="load-metric-box">
                  <div class="load-val accent">{{ hasData ? '13:00' : '00:00' }}</div>
                  <div class="load-sub">Пиковое время</div>
                </div>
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
            <div class="schedule-top d-flex align-items-center justify-content-between gap-3 mb-4">
              <h2 class="schedule-title m-0">Расписание</h2>

              <div class="trainer-dropdown-wrap">
                <button
                    type="button"
                    class="trainer-filter-btn"
                    @click="showTrainerMenu = !showTrainerMenu"
                >
                  <span>Все тренеры</span>
                  <span class="chev">{{ showTrainerMenu ? '⌃' : '⌄' }}</span>
                </button>

                <div v-if="showTrainerMenu" class="trainer-popover">
                  <button type="button" class="select-all-row" @click="selectAllTrainers">
                    <span>Выбрать все</span>
                    <span class="check-circle" :class="{ checked: selectedTrainers.length === trainers.length }">
                      ✓
                    </span>
                  </button>

                  <label
                      v-for="trainer in trainers"
                      :key="trainer.id"
                      class="trainer-menu-row"
                  >
                    <span>{{ trainer.name }}</span>
                    <input
                        v-model="selectedTrainers"
                        type="checkbox"
                        :value="trainer.id"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div class="figma-schedule-board">
              <!-- Шапка дней недели -->
              <div class="board-header">
                <div class="time-spacer"></div>
                <div class="days-track">
                  <button
                      v-for="col in scheduleDays"
                      :key="col.date"
                      type="button"
                      class="day-col-btn"
                      :class="{ active: activeScheduleDay === col.date }"
                      @click="activeScheduleDay = col.date"
                  >
                    <span class="day-num">{{ col.date }}</span>
                    <span class="day-name">{{ col.day }}</span>
                  </button>
                </div>
              </div>

              <!-- Сетка часов и событий -->
              <div class="board-body">
                <div class="hours-col">
                  <div v-for="time in scheduleHours" :key="time" class="hour-label">
                    {{ time }}
                  </div>
                </div>

                <div class="timeline-area">
                  <div
                      v-for="time in scheduleHours"
                      :key="'line-' + time"
                      class="hour-row"
                  ></div>

                  <!-- Вертикальная линия выбранного дня -->
                  <div
                      class="active-day-line"
                      :style="{ left: activeDayLineLeft }"
                  ></div>

                  <!-- Карточка группового курса -->
                  <div v-if="hasData && isTrainerSelected(1)" class="figma-course-card">
                    <div class="course-card-head">
                      <span class="course-card-title">Курс групповой</span>
                      <span class="course-card-count">10</span>
                    </div>
                    <div class="course-card-trainer">Азиза Рахимова</div>
                  </div>

                  <!-- Список участников/записей -->
                  <div v-if="hasData" class="attendees-stack">
                    <div
                        v-for="(att, idx) in attendeesList"
                        :key="att.id"
                        class="attendee-pill"
                    >
                      <span class="mini-avatar">{{ att.initials }}</span>
                      <span class="attendee-name">{{ att.name }}</span>
                      <span class="attendee-check" :class="{ lime: idx >= 2 }">✓</span>
                    </div>
                  </div>

                  <!-- Круглые аватары в слотах -->
                  <span v-if="hasData && isTrainerSelected(2)" class="slot-avatar av-1">РГ</span>
                  <span v-if="hasData && isTrainerSelected(3)" class="slot-avatar av-2">МК</span>
                  <span v-if="hasData && isTrainerSelected(1)" class="slot-avatar av-3">АР</span>
                </div>
              </div>
            </div>

            <!-- Нижние кнопки действий -->
            <div class="schedule-bottom-actions d-flex flex-wrap justify-content-end gap-3 mt-4">
              <button
                  type="button"
                  class="btn-outline-lime"
                  @click="notify('Курс выбран для переноса')"
              >
                Перенести курс
              </button>
              <button
                  type="button"
                  class="btn-outline-lime"
                  @click="notify('Все курсы перенесены')"
              >
                Перенести все курсы
              </button>
            </div>
          </section>
        </template>

        <!-- Раздел «Клиенты» и заглушка для остальных вкладок -->
        <ClientsView v-else-if="activeTab === 'clients'" :has-data="hasData" />
        <section v-else class="card empty-section">
          <h2 class="h5 fw-bold mb-2">{{ currentTabTitle }}</h2>
          <p class="m-0">Раздел готов к наполнению данными и подключению API.</p>
        </section>
      </main>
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
      showTrainerMenu: true,
      activeScheduleDay: '10',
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
      scheduleHours: [
        '08:00', '09:00', '10:00', '11:00', '12:00',
        '13:00', '14:00', '15:00', '16:00', '17:00',
        '18:00', '19:00',
      ],
      scheduleDays: [
        { day: 'Пон', date: '9' },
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
      attendeesList: [
        { id: 1, name: 'Нигора Шарипова', initials: 'НШ' },
        { id: 2, name: 'Нигора Шарипова', initials: 'НШ' },
        { id: 3, name: 'Нигора Шарипова', initials: 'НШ' },
        { id: 4, name: 'Нигора Шарипова', initials: 'НШ' },
      ],
    };
  },
  computed: {
    currentTabTitle() {
      return this.navTabs.find((t) => t.key === this.activeTab)?.label || 'Главная';
    },
    activePeriodLabel() {
      return this.periods.find((p) => p.key === this.activePeriod)?.label || 'Месяц';
    },
    activeDayLineLeft() {
      const idx = this.scheduleDays.findIndex((d) => d.date === this.activeScheduleDay);
      const safeIdx = idx >= 0 ? idx : 1;
      return `calc(${(safeIdx + 0.5) * (100 / this.scheduleDays.length)}%)`;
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
        revenue: '122523',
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
    isTrainerSelected(id) {
      return this.selectedTrainers.includes(id);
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

.main-container {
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

.page-title {
  font-size: 32px;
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
  border-radius: 30px;
  padding: 40px;
  color: #ffffff;
  min-width: 0;
}

.kpi-top-group .kpi-card {
  min-height: 190px;
}

.kpi-card.clickable {
  cursor: pointer;
  transition: border-color 0.2s;
}

.kpi-card.clickable:hover {
  border-color: #c8ff00;
}

.card-label {
  font-size: 16px;
  font-weight: 500;
  color: #e5e7eb;
  margin-bottom: 14px;
}

.kpi-row {
  width: 100%;
}

.kpi-left {
  min-width: 0;
}

.kpi-num {
  font-size: 50px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.005em;
  margin-bottom: 14px;
}

.spark {
  width: 152px;
  height: 115.31px;
  flex-shrink: 0;
  align-self: center;
  margin-top: -24px;
}

.badge-trend {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
}

.badge-trend.positive {
  background: rgba(34, 197, 94, 0.16);
  color: #22c55e;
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
  font-size: 13px;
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

.load-card {
  min-height: 513px;
}

.load-title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 28px;
  line-height: 1;
  letter-spacing: 0.005em;
  min-height: 34px;
  display: inline-flex;
  align-items: center;
}

.load-metric-box {
  min-height: 74px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.load-val {
  font-size: 26px;
  font-weight: 700;
}

.load-val.accent {
  color: #c8ff00;
}

.load-sub {
  font-size: 13px;
  color: #9ca3af;
}

.schedule-card {
  min-height: 1031px;
}

.schedule-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 28px;
  font-weight: 600;
  color: #ffffff;
}

.trainer-dropdown-wrap {
  position: relative;
}

.trainer-filter-btn {
  background: #181a18;
  border: 1px solid #2b2e2b;
  color: #ffffff;
  border-radius: 10px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.trainer-popover {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 240px;
  background: #141614;
  border: 1px solid #2a2d2a;
  border-radius: 14px;
  padding: 12px 14px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.select-all-row {
  background: transparent;
  border: none;
  padding: 0;
  color: #c8ff00;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.check-circle {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid #4b5563;
  color: transparent;
  font-size: 11px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.check-circle.checked {
  background: #c8ff00;
  border-color: #c8ff00;
  color: #0c0d0c;
  font-weight: 700;
}

.trainer-menu-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  color: #e5e7eb;
  cursor: pointer;
  margin: 0;
}

.trainer-menu-row input {
  accent-color: #c8ff00;
  width: 16px;
  height: 16px;
}

.figma-schedule-board {
  background: #101210;
  border: 1px solid #222522;
  border-radius: 18px;
  padding: 24px 20px;
}

.board-header {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
}

.time-spacer {
  width: 68px;
  flex-shrink: 0;
}

.days-track {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.day-col-btn {
  background: transparent;
  border: none;
  min-width: 43px;
  min-height: 45px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  cursor: pointer;
  border-radius: 8px;
}

.day-num {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 400;
  line-height: 1.125;
  color: #d1d5db;
}

.day-name {
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: #9ca3af;
}

.day-col-btn.active .day-num,
.day-col-btn.active .day-name {
  color: #c8ff00;
}

.board-body {
  position: relative;
  display: flex;
}

.hours-col {
  width: 68px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}

.hour-label {
  width: 53px;
  height: 54px;
  font-size: 13px;
  color: #9ca3af;
  display: flex;
  align-items: flex-start;
}

.timeline-area {
  position: relative;
  flex: 1;
  min-height: 648px;
}

.hour-row {
  height: 54px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

.active-day-line {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(200, 255, 0, 0.35);
  pointer-events: none;
}

.figma-course-card {
  position: absolute;
  top: 182px;
  left: 24%;
  width: 172px;
  background: #f59e0b;
  color: #111311;
  border-radius: 10px;
  padding: 10px 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  z-index: 3;
}

.course-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 2px;
}

.course-card-trainer {
  font-size: 11px;
  font-weight: 500;
  opacity: 0.9;
}

.attendees-stack {
  position: absolute;
  top: 244px;
  left: 27%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  z-index: 4;
}

.attendee-pill {
  background: #1b1e1b;
  border: 1px solid #2f332f;
  border-radius: 999px;
  padding: 4px 10px 4px 6px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: #e5e7eb;
}

.mini-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #2b2f2b;
  color: #c8ff00;
  font-size: 9px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.attendee-check {
  color: #9ca3af;
  font-weight: 700;
}

.attendee-check.lime {
  color: #22c55e;
}

.slot-avatar {
  position: absolute;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #262a26;
  border: 2px solid #c8ff00;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.slot-avatar.av-1 {
  top: 95px;
  left: 8%;
}

.slot-avatar.av-2 {
  top: 285px;
  left: 56%;
}

.slot-avatar.av-3 {
  top: 395px;
  left: 19%;
}

.btn-outline-lime {
  background: transparent;
  border: 1px solid #c8ff00;
  color: #ffffff;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.btn-outline-lime:hover {
  background: rgba(200, 255, 0, 0.12);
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