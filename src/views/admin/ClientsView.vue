<template>
  <div class="clients-page">
    <!-- Детальный профиль клиента в отдельном view -->
    <ClientProfileView
        v-if="selectedClient"
        :client="selectedClient"
        @back="selectedClient = null"
        @toggle-block="toggleBlockClient"
        @delete-client="deleteClient"
        @notify="notify"
    />

    <!-- Список клиентов или заблокированных -->
    <template v-else>
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div class="d-flex align-items-center gap-2">
          <button
              v-if="showBlockedOnly"
              type="button"
              class="back-link"
              @click="showBlockedOnly = false"
          >
            ← Заблокированные
          </button>
          <h1 v-else class="clients-page-title m-0">Клиенты</h1>
        </div>

        <button
            v-if="!showBlockedOnly"
            type="button"
            class="btn-lime add-client-btn"
            @click="showAddModal = true"
        >
          Добавить
        </button>
      </div>

      <!-- KPI-карточки по макету Figma -->
      <div v-if="!showBlockedOnly" class="row g-3 mb-4">
        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Новые пользователи</div>
            <div class="kpi-figma-num">{{ hasData ? animatedKpi.newUsers : 0 }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 10% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Абонемент</div>
            <div class="kpi-figma-num">{{ hasData ? animatedKpi.subscriptions : 0 }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 15% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Курсы индивидуальные</div>
            <div class="kpi-figma-num">{{ hasData ? animatedKpi.individualCourses : 0 }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 15% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Курсы групповые</div>
            <div class="kpi-figma-num">{{ hasData ? animatedKpi.groupCourses : 0 }}</div>
            <span class="trend-badge trend-down" v-if="hasData">↓ -5% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Услуги</div>
            <div class="kpi-figma-num">{{ hasData ? animatedKpi.services : 0 }}</div>
            <span class="trend-badge trend-down" v-if="hasData">↓ 10% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>
      </div>

      <!-- Поиск, фильтр заблокированных и таблица -->
      <div class="panel-card table-panel-card">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <input
              v-model="searchQuery"
              type="text"
              class="search-input"
              placeholder="Поиск по всем параметрам"
          />

          <button
              v-if="!showBlockedOnly"
              type="button"
              class="link-muted"
              @click="showBlockedOnly = true"
          >
            Заблокированные
          </button>
        </div>

        <div class="table-responsive">
          <table class="clients-table w-100">
            <thead>
            <tr>
              <th class="sortable-th" @click="toggleSort('name')">
                ФИО <span class="sort-arrow">{{ getSortArrow('name') }}</span>
              </th>
              <th class="sortable-th" @click="toggleSort('phone')">
                Телефон <span class="sort-arrow">{{ getSortArrow('phone') }}</span>
              </th>
              <th class="sortable-th" @click="toggleSort('status')">
                Статус <span class="sort-arrow">{{ getSortArrow('status') }}</span>
              </th>
              <th class="sortable-th" @click="toggleSort('subscriptionCount')">
                Абонемент <span class="sort-arrow">{{ getSortArrow('subscriptionCount') }}</span>
              </th>
              <th class="sortable-th" @click="toggleSort('courseType')">
                Курсы <span class="sort-arrow">{{ getSortArrow('courseType') }}</span>
              </th>
              <th class="sortable-th" @click="toggleSort('services')">
                Услуги <span class="sort-arrow">{{ getSortArrow('services') }}</span>
              </th>
            </tr>
            </thead>
            <tbody>
            <tr
                v-for="client in sortedAndFilteredClients"
                :key="client.id"
                class="client-row"
                @click="selectedClient = client"
            >
              <td class="client-name-cell" v-html="highlightMatch(client.name)"></td>
              <td class="text-secondary" v-html="highlightMatch(client.phone)"></td>
              <td>
                  <span :class="['status-badge', client.status.toLowerCase()]">
                    {{ client.status }}
                  </span>
              </td>
              <td>
                <span class="count-dot lime">{{ client.subscriptionCount }}</span>
              </td>
              <td>
                <span v-html="highlightMatch(client.courseType)"></span>
              </td>
              <td>
                <div class="d-flex gap-1">
                    <span
                        v-for="(badge, idx) in client.serviceBadges"
                        :key="idx"
                        :class="['count-dot', badge.color]"
                    >
                      {{ badge.value }}
                    </span>
                </div>
              </td>
            </tr>
            <tr v-if="sortedAndFilteredClients.length === 0">
              <td colspan="6" class="text-center text-secondary py-4">
                Клиенты не найдены
              </td>
            </tr>
            </tbody>
          </table>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-2 small text-secondary">
          <div>
            Общее количество пользователей:
            <span class="lime-text fw-semibold">
              {{
                searchQuery.trim()
                    ? sortedAndFilteredClients.length
                    : showBlockedOnly
                        ? '542'
                        : hasData
                            ? '2504'
                            : '0'
              }}
            </span>
          </div>
          <div class="pagination-bar">
            <span class="page-num active">1</span>
            <span class="page-num">2</span>
            <span class="page-num">3</span>
            <span class="page-num">4</span>
            <span class="page-num">5</span>
            <span class="page-num">...</span>
            <span class="page-num">30</span>
          </div>
        </div>
      </div>
    </template>

    <!-- Модалка «Добавить пользователя» -->
    <div v-if="showAddModal" class="modal-backdrop" @click.self="showAddModal = false">
      <div class="modal-card">
        <h2 class="h6 fw-bold text-uppercase text-center mb-3">Добавить пользователя</h2>

        <form @submit.prevent="addClient">
          <div class="mb-2">
            <label class="form-label small text-secondary">Имя*</label>
            <input v-model="newClient.firstName" type="text" class="dark-input" placeholder="Введите имя" required />
          </div>

          <div class="mb-2">
            <label class="form-label small text-secondary">Фамилия*</label>
            <input v-model="newClient.lastName" type="text" class="dark-input" placeholder="Введите фамилию" required />
          </div>

          <div class="mb-2">
            <label class="form-label small text-secondary">Номер телефона*</label>
            <input v-model="newClient.phone" type="text" class="dark-input" placeholder="+992 92 000 00 00" required />
          </div>

          <div class="mb-2">
            <label class="form-label small text-secondary">Дата рождения*</label>
            <input v-model="newClient.birthDate" type="date" class="dark-input" />
          </div>

          <div class="d-flex gap-4 my-2 small">
            <label class="d-flex align-items-center gap-1">
              <input v-model="newClient.gender" type="radio" value="male" /> Мужской
            </label>
            <label class="d-flex align-items-center gap-1">
              <input v-model="newClient.gender" type="radio" value="female" /> Женский
            </label>
          </div>

          <div class="row g-2 mb-3">
            <div class="col-4">
              <label class="form-label small text-secondary">Возраст</label>
              <input v-model="newClient.age" type="number" class="dark-input" placeholder="25" />
            </div>
            <div class="col-4">
              <label class="form-label small text-secondary">Рост</label>
              <input v-model="newClient.height" type="number" class="dark-input" placeholder="170" />
            </div>
            <div class="col-4">
              <label class="form-label small text-secondary">Вес</label>
              <input v-model="newClient.weight" type="number" class="dark-input" placeholder="60" />
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2">
            <button type="button" class="btn-dark-outline" @click="showAddModal = false">Отмена</button>
            <button type="submit" class="btn-lime">Добавить</button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="toastText" class="toast-notice">{{ toastText }}</div>
  </div>
</template>

<script>
import ClientProfileView from './ClientProfileView.vue';

export default {
  name: 'ClientsView',
  components: {
    ClientProfileView,
  },
  props: {
    hasData: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      searchQuery: '',
      sortKey: '',
      sortDir: 'asc',
      showBlockedOnly: false,
      selectedClient: null,
      showAddModal: false,
      toastText: '',
      animatedKpi: {
        newUsers: 0,
        subscriptions: 0,
        individualCourses: 0,
        groupCourses: 0,
        services: 0,
      },
      kpiRafIds: {},
      newClient: {
        firstName: '',
        lastName: '',
        phone: '',
        birthDate: '',
        gender: 'female',
        age: '',
        height: '',
        weight: '',
      },
      clients: [
        {
          id: 1,
          name: 'Азиза Султанова',
          phone: '92 000 00 00',
          status: 'Bronze',
          subscriptionCount: 1,
          courseType: 'Кардио',
          blocked: false,
          serviceBadges: [{ value: 1, color: 'blue' }],
        },
        {
          id: 2,
          name: 'Азиза Султанова',
          phone: '92 000 00 00',
          status: 'Silver',
          subscriptionCount: 1,
          courseType: 'Кардио',
          blocked: false,
          serviceBadges: [
            { value: 2, color: 'pink' },
            { value: 1, color: 'blue' },
          ],
        },
        {
          id: 3,
          name: 'Азиза Султанова',
          phone: '92 000 00 00',
          status: 'Bronze',
          subscriptionCount: 2,
          courseType: 'Силовые',
          blocked: false,
          serviceBadges: [
            { value: 1, color: 'pink' },
            { value: 1, color: 'purple' },
            { value: 1, color: 'green' },
          ],
        },
        {
          id: 4,
          name: 'Азиза Султанова',
          phone: '92 000 00 00',
          status: 'Gold',
          subscriptionCount: 1,
          courseType: 'Силовые',
          blocked: false,
          serviceBadges: [{ value: 3, color: 'green' }],
        },
        {
          id: 5,
          name: 'Азиза Султанова',
          phone: '92 000 00 00',
          status: 'Gold',
          subscriptionCount: 1,
          courseType: 'Кардио',
          blocked: true,
          serviceBadges: [{ value: 1, color: 'blue' }],
        },
      ],
    };
  },
  computed: {
    sortedAndFilteredClients() {
      const q = this.searchQuery.trim().toLowerCase();
      const qDigits = q.replace(/\D/g, '');

      const list = this.clients.filter((c) => {
        if (this.showBlockedOnly && !c.blocked) return false;
        if (!this.showBlockedOnly && c.blocked) return false;
        if (!q) return true;

        const nameMatch = String(c.name || '').toLowerCase().includes(q);
        const phoneStr = String(c.phone || '').toLowerCase();
        const phoneDigits = phoneStr.replace(/\D/g, '');
        const phoneMatch =
            phoneStr.includes(q) || (qDigits.length > 0 && phoneDigits.includes(qDigits));
        const statusMatch = String(c.status || '').toLowerCase().includes(q);
        const courseMatch = String(c.courseType || '').toLowerCase().includes(q);
        const subMatch = String(c.subscriptionCount ?? '').toLowerCase().includes(q);
        const servicesSum = (c.serviceBadges || []).reduce(
            (acc, b) => acc + (Number(b.value) || 0),
            0
        );
        const servicesMatch = String(servicesSum).includes(q);

        return (
            nameMatch ||
            phoneMatch ||
            statusMatch ||
            courseMatch ||
            subMatch ||
            servicesMatch
        );
      });

      if (!this.sortKey) return list;

      const statusRank = { bronze: 1, silver: 2, gold: 3 };
      const dir = this.sortDir === 'asc' ? 1 : -1;

      return [...list].sort((a, b) => {
        if (this.sortKey === 'subscriptionCount') {
          return ((Number(a.subscriptionCount) || 0) - (Number(b.subscriptionCount) || 0)) * dir;
        }

        if (this.sortKey === 'services') {
          const sumA = (a.serviceBadges || []).reduce((s, item) => s + (Number(item.value) || 0), 0);
          const sumB = (b.serviceBadges || []).reduce((s, item) => s + (Number(item.value) || 0), 0);
          return (sumA - sumB) * dir;
        }

        if (this.sortKey === 'status') {
          const rA = statusRank[String(a.status || '').toLowerCase()] || 0;
          const rB = statusRank[String(b.status || '').toLowerCase()] || 0;
          return (rA - rB) * dir;
        }

        if (this.sortKey === 'phone') {
          const pA = String(a.phone || '').replace(/\D/g, '');
          const pB = String(b.phone || '').replace(/\D/g, '');
          return pA.localeCompare(pB, 'ru', { numeric: true }) * dir;
        }

        const valA = String(a[this.sortKey] || '').toLowerCase();
        const valB = String(b[this.sortKey] || '').toLowerCase();
        return valA.localeCompare(valB, 'ru') * dir;
      });
    },
  },
  mounted() {
    this.animateAllKpiOnLoad();
  },
  beforeUnmount() {
    Object.values(this.kpiRafIds).forEach((id) => {
      if (id) cancelAnimationFrame(id);
    });
  },
  methods: {
    toggleSort(key) {
      if (this.sortKey !== key) {
        this.sortKey = key;
        this.sortDir = 'asc';
      } else if (this.sortDir === 'asc') {
        this.sortDir = 'desc';
      } else {
        this.sortKey = '';
        this.sortDir = 'asc';
      }
    },
    getSortArrow(key) {
      if (this.sortKey !== key) return '↕';
      return this.sortDir === 'asc' ? '↑' : '↓';
    },
    animateAllKpiOnLoad() {
      if (!this.hasData) return;
      this.animateKpiValue('newUsers', 35620);
      this.animateKpiValue('subscriptions', 340);
      this.animateKpiValue('individualCourses', 520);
      this.animateKpiValue('groupCourses', 489);
      this.animateKpiValue('services', 15022);
    },
    animateKpiValue(field, target) {
      if (this.kpiRafIds[field]) {
        cancelAnimationFrame(this.kpiRafIds[field]);
      }

      const duration = 700;
      const startTime = performance.now();
      this.animatedKpi[field] = 0;

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.animatedKpi[field] = Math.round(target * eased);

        if (progress < 1) {
          this.kpiRafIds[field] = requestAnimationFrame(step);
        } else {
          this.animatedKpi[field] = target;
        }
      };

      this.kpiRafIds[field] = requestAnimationFrame(step);
    },
    highlightMatch(text) {
      const q = this.searchQuery.trim();
      if (!q) return text;
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return String(text).replace(
          new RegExp(`(${escaped})`, 'gi'),
          '<mark class="search-mark">$1</mark>'
      );
    },
    addClient() {
      const fullName = `${this.newClient.firstName} ${this.newClient.lastName}`.trim() || 'Новый клиент';
      this.clients.unshift({
        id: Date.now(),
        name: fullName,
        phone: this.newClient.phone.replace(/^\+992\s*/, '') || '92 000 00 00',
        status: 'Bronze',
        subscriptionCount: 1,
        courseType: 'Кардио',
        age: this.newClient.age,
        height: this.newClient.height,
        weight: this.newClient.weight,
        blocked: false,
        serviceBadges: [{ value: 1, color: 'blue' }],
      });
      this.showAddModal = false;
      this.newClient = {
        firstName: '',
        lastName: '',
        phone: '',
        birthDate: '',
        gender: 'female',
        age: '',
        height: '',
        weight: '',
      };
      this.notify('Пользователь добавлен в список клиентов');
    },
    toggleBlockClient(client) {
      client.blocked = !client.blocked;
    },
    deleteClient(client) {
      this.clients = this.clients.filter((c) => c.id !== client.id);
      this.selectedClient = null;
      this.notify('Клиент удалён');
    },
    notify(msg) {
      this.toastText = msg;
      setTimeout(() => {
        if (this.toastText === msg) this.toastText = '';
      }, 2600);
    },
  },
};
</script>

<style scoped>
.clients-page {
  font-family: 'Montserrat', sans-serif;
  color: #ffffff;
}

.clients-page-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 38px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.005em;
  color: #ffffff;
}

.add-client-btn {
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.add-client-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(200, 255, 0, 0.25);
}

.panel-card {
  background: #141614;
  border: 1px solid #222522;
  border-radius: 16px;
  padding: 24px 28px;
}

.table-panel-card {
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.table-panel-card:hover {
  border-color: rgba(200, 255, 0, 0.45);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.08);
}

.kpi-figma-card {
  min-height: 190px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.kpi-figma-card:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.kpi-figma-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 500;
  line-height: 1;
  color: #ffffff;
}

.kpi-figma-num {
  font-family: 'Montserrat', sans-serif;
  font-size: 50px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.005em;
  color: #ffffff;
  margin: 14px 0;
  font-variant-numeric: tabular-nums;
}

.trend-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  width: fit-content;
}

.trend-up {
  background: rgba(34, 197, 94, 0.16);
  color: #22c55e;
}

.trend-down {
  background: rgba(239, 68, 68, 0.18);
  color: #ef4444;
}

.trend-neutral {
  background: #1f221f;
  color: #6b7280;
}

.lime-text {
  color: #c8ff00;
}

.btn-lime {
  background: #c8ff00;
  color: #0c0d0c;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-dark-outline {
  background: #1b1e1b;
  color: #d1d5db;
  border: 1px solid #2e332e;
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 13px;
  cursor: pointer;
}

.back-link {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
  padding: 0;
  cursor: pointer;
}

.search-input {
  background: #0e100e;
  border: 1px solid #262926;
  color: #ffffff;
  border-radius: 8px;
  padding: 9px 14px;
  font-size: 14px;
  min-width: 260px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-input:hover,
.search-input:focus {
  outline: none;
  border-color: #c8ff00;
  box-shadow: 0 0 12px rgba(200, 255, 0, 0.12);
}

.link-muted {
  background: none;
  border: none;
  color: #9ca3af;
  font-size: 13px;
  text-decoration: underline;
  cursor: pointer;
  transition: color 0.2s ease;
}

.link-muted:hover {
  color: #c8ff00;
}

.clients-table th {
  color: #9ca3af;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 11px 14px;
  border-bottom: 1px solid #222522;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.clients-table th:hover {
  color: #ffffff;
}

.sortable-th {
  cursor: pointer;
  user-select: none;
}

.sortable-th:hover .sort-arrow {
  color: #c8ff00;
}

.sort-arrow {
  margin-left: 4px;
  font-size: 12px;
  color: #9ca3af;
}

.clients-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #1b1e1b;
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.3;
  white-space: nowrap;
  transition: transform 0.22s ease, color 0.22s ease;
}

.client-name-cell {
  color: #ffffff;
  font-size: 15px;
}

.client-row {
  cursor: pointer;
  transition: background-color 0.22s ease;
}

.client-row:hover {
  background: #1b1f1b;
}

.client-row:hover td:first-child {
  transform: translateX(6px);
  color: #c8ff00;
}

.client-row:hover .count-dot {
  transform: scale(1.12);
}

:deep(.search-mark) {
  background: rgba(200, 255, 0, 0.25);
  color: #c8ff00;
  padding: 0 2px;
  border-radius: 3px;
}

.status-badge {
  font-weight: 600;
}

.status-badge.bronze {
  color: #d97706;
}

.status-badge.silver {
  color: #cbd5e1;
}

.status-badge.gold {
  color: #facc15;
}

.count-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  transition: transform 0.2s ease;
}

.count-dot.lime {
  background: #c8ff00;
  color: #0c0d0c;
}

.count-dot.blue {
  background: #3b82f6;
  color: #ffffff;
}

.count-dot.pink {
  background: #ec4899;
  color: #ffffff;
}

.count-dot.purple {
  background: #a855f7;
  color: #ffffff;
}

.count-dot.green {
  background: #22c55e;
  color: #0c0d0c;
}

.page-num {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.page-num:not(.active):hover {
  background: #222622;
  color: #c8ff00;
  transform: translateY(-2px);
}

.page-num.active {
  background: #c8ff00;
  color: #0c0d0c;
  font-weight: 700;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  padding: 16px;
}

.modal-card {
  background: #161816;
  border: 1px solid #2a2e2a;
  border-radius: 16px;
  padding: 20px;
  width: 360px;
  max-width: 100%;
}

.dark-input {
  width: 100%;
  background: #0e100e;
  border: 1px solid #262926;
  color: #ffffff;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 13px;
}

.toast-notice {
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
</style>