<template>
  <div class="clients-page">
    <!-- Детальная страница / профиль клиента -->
    <div v-if="selectedClient" class="client-profile">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <button type="button" class="back-link" @click="selectedClient = null">
          ← {{ selectedClient.name }}
        </button>

        <div class="d-flex flex-wrap gap-2">
          <button type="button" class="btn-lime" @click="openAddModalForClient">
            + Добавить услугу
          </button>
          <button type="button" class="btn-dark-outline" @click="toggleBlockClient(selectedClient)">
            {{ selectedClient.blocked ? 'Разблокировать' : 'Заблокировать' }}
          </button>
        </div>
      </div>

      <div class="panel-card profile-header-card mb-4">
        <div class="row g-3 align-items-center">
          <div class="col-12 col-lg-6 d-flex align-items-center gap-3">
            <div class="profile-avatar">{{ getInitials(selectedClient.name) }}</div>
            <div>
              <div class="profile-name text-uppercase">{{ selectedClient.name }}</div>
              <div class="text-secondary">+992 {{ selectedClient.phone }}</div>
              <span :class="['status-badge', 'small', selectedClient.status.toLowerCase()]">
                Статус: {{ selectedClient.status }}
              </span>
            </div>
          </div>
          <div class="col-4 col-lg-2">
            <div class="text-secondary small">Возраст</div>
            <div class="profile-metric">{{ selectedClient.age || 25 }}</div>
          </div>
          <div class="col-4 col-lg-2">
            <div class="text-secondary small">Рост</div>
            <div class="profile-metric">{{ selectedClient.height || 170 }}</div>
          </div>
          <div class="col-4 col-lg-2">
            <div class="text-secondary small">Вес</div>
            <div class="profile-metric">{{ selectedClient.weight || 60 }}</div>
          </div>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="panel-card h-100">
            <div class="profile-stat-label mb-1">Курсы групповые</div>
            <div class="fw-semibold fs-5 lime-text">Кардио нагрузки</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="panel-card h-100">
            <div class="profile-stat-label mb-1">Абонемент</div>
            <div class="profile-stat-num">{{ selectedClient.subscriptionCount }}</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="panel-card h-100">
            <div class="profile-stat-label mb-1">Танцы</div>
            <div class="profile-stat-num">18</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="panel-card h-100">
            <div class="profile-stat-label mb-1">Массаж</div>
            <div class="profile-stat-num">15</div>
          </div>
        </div>
      </div>

      <!-- Блок Карты -->
      <div class="panel-card mb-4">
        <h2 class="profile-section-title mb-3">Карты</h2>
        <div class="row g-3">
          <div class="col-12 col-md-6">
            <div class="bonus-card bronze-card h-100">
              <div class="fw-bold fs-5 bronze-title">{{ selectedClient.status.toUpperCase() }}</div>
              <div class="fw-bold fs-3 my-1">500 TJS</div>
              <div class="small text-secondary text-uppercase mt-3">{{ selectedClient.name }}</div>
              <div class="small text-secondary">+992 {{ selectedClient.phone }}</div>
            </div>
          </div>
          <div class="col-12 col-md-6">
            <div class="bonus-card dark-card h-100">
              <div class="fw-bold fs-4 lime-text">20 БОНУСОВ</div>
              <div class="small text-secondary text-uppercase mt-4">{{ selectedClient.name }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Блок Тренировки -->
      <div class="panel-card">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <h2 class="profile-section-title m-0">Тренировки</h2>
          <div class="d-flex align-items-center gap-3">
            <span class="text-secondary">Урок 5</span>
            <span class="lime-text fw-semibold">‹ Октябрь ›</span>
          </div>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div class="kcal-ring">
            <div class="fw-bold fs-4">652</div>
            <div class="small text-secondary">ккал</div>
          </div>
          <div class="text-secondary">
            Кардио нагрузки, Группа · Абонемент: 12 · Осталось: 6
          </div>
        </div>
      </div>
    </div>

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
            <div class="kpi-figma-num">{{ hasData ? '35620' : '0' }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 10% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Абонемент</div>
            <div class="kpi-figma-num">{{ hasData ? '340' : '0' }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 15% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Курсы индивидуальные</div>
            <div class="kpi-figma-num">{{ hasData ? '520' : '0' }}</div>
            <span class="trend-badge trend-up" v-if="hasData">↑ 15% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Курсы групповые</div>
            <div class="kpi-figma-num">{{ hasData ? '489' : '0' }}</div>
            <span class="trend-badge trend-down" v-if="hasData">↓ -5% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>

        <div class="col-12 col-md-6 col-xl-4">
          <div class="panel-card kpi-figma-card">
            <div class="kpi-figma-title">Услуги</div>
            <div class="kpi-figma-num">{{ hasData ? '15022' : '0' }}</div>
            <span class="trend-badge trend-down" v-if="hasData">↓ 10% от предыдущего периода</span>
            <span class="trend-badge trend-neutral" v-else>↑↓ 0% от предыдущего периода</span>
          </div>
        </div>
      </div>

      <!-- Поиск, фильтр заблокированных и таблица -->
      <div class="panel-card">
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
              <th>ФИО ↕</th>
              <th>Телефон ↕</th>
              <th>Статус ↕</th>
              <th>Абонемент ↕</th>
              <th>Курсы ↕</th>
              <th>Услуги ↕</th>
            </tr>
            </thead>
            <tbody>
            <tr
                v-for="client in filteredClients"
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
            <tr v-if="filteredClients.length === 0">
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
              {{ showBlockedOnly ? '542' : hasData ? '2504' : '0' }}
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

    <!-- Модалка добавления услуги или курса клиенту -->
    <div v-if="showAddServiceModal" class="modal-backdrop" @click.self="showAddServiceModal = false">
      <div class="modal-card service-modal">
        <div class="d-flex justify-content-between align-items-start mb-3">
          <div class="small text-secondary text-uppercase">
            <div>НАЛИЧНЫЕ</div>
            <div class="mt-1">БОНУСЫ</div>
          </div>
          <div class="small fw-bold text-end">
            <div class="lime-text">500 TJS</div>
            <div class="lime-text mt-1">100</div>
          </div>
        </div>

        <!-- Переключатель Услуги / Курсы -->
        <div class="mode-switch mb-3">
          <button
              type="button"
              :class="['mode-btn', { active: orderTab === 'services' }]"
              @click="switchOrderTab('services')"
          >
            Услуги
          </button>
          <button
              type="button"
              :class="['mode-btn', { active: orderTab === 'courses' }]"
              @click="switchOrderTab('courses')"
          >
            Курсы
          </button>
        </div>

        <!-- Режим «Услуги» -->
        <template v-if="orderTab === 'services'">
          <div class="mb-2">
            <label class="form-label small lime-text mb-1">Услуга</label>
            <select v-model="serviceForm.service" class="dark-input">
              <option value="">Услуга</option>
              <option value="Массаж">Массаж (-5%)</option>
              <option value="Йога">Йога</option>
              <option value="Танцы">Танцы</option>
            </select>
          </div>

          <div class="mb-2">
            <label class="form-label small text-secondary mb-1">Количество</label>
            <input
                v-model.number="serviceForm.qty"
                type="number"
                min="0"
                class="dark-input"
                placeholder="Количество"
            />
          </div>
        </template>

        <!-- Режим «Курсы» -->
        <template v-else>
          <div class="mb-2">
            <label class="form-label small lime-text mb-1">Курсы</label>
            <select v-model="courseForm.course" class="dark-input">
              <option value="">Курсы</option>
              <option value="Кардио нагрузки">Кардио нагрузки</option>
              <option value="Кардио нагрузки, Групповой">Кардио нагрузки, Групповой</option>
              <option value="Кардио">Кардио</option>
              <option value="Кардио, Групповой">Кардио, Групповой</option>
            </select>
          </div>
        </template>

        <!-- Оплата бонусами -->
        <div class="mb-3">
          <label class="form-label small lime-text mb-1">Оплата бонусами</label>
          <input
              v-model.number="activeBonusInput"
              type="number"
              min="0"
              max="100"
              class="dark-input"
              placeholder="Бонусы"
          />
        </div>

        <!-- Итоговый расчёт -->
        <div class="summary-box small mb-3">
          <div class="d-flex justify-content-between text-secondary mb-1">
            <span>Сумма без скидки</span>
            <span>{{ formatMoney(rawTotal) }} TJS</span>
          </div>
          <div class="d-flex justify-content-between text-secondary mb-1">
            <span>Сумма скидки</span>
            <span>{{ formatMoney(discountAmount) }} TJS</span>
          </div>
          <div class="d-flex justify-content-between text-secondary mb-1">
            <span>Оплата бонусами</span>
            <span>{{ activeBonus > 0 ? `${activeBonus} Б` : '' }}</span>
          </div>
          <div class="d-flex justify-content-between text-secondary mb-2">
            <span>Получение бонусов</span>
            <span>{{ earnedBonuses > 0 ? `+${earnedBonuses} Б` : '' }}</span>
          </div>
          <div class="d-flex justify-content-between fw-bold pt-1">
            <span>ИТОГО</span>
            <span class="lime-text">={{ formatMoney(finalTotal) }} TJS</span>
          </div>
        </div>

        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="btn-dark-outline" @click="showAddServiceModal = false">Отмена</button>
          <button
              type="button"
              :class="['btn-lime', { 'btn-disabled': !canConfirmOrder }]"
              :disabled="!canConfirmOrder"
              @click="confirmAddOrder"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>

    <div v-if="toastText" class="toast-notice">{{ toastText }}</div>
  </div>
</template>

<script>
export default {
  name: 'ClientsView',
  props: {
    hasData: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      searchQuery: '',
      showBlockedOnly: false,
      selectedClient: null,
      showAddModal: false,
      showAddServiceModal: false,
      orderTab: 'services',
      toastText: '',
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
      serviceForm: {
        service: '',
        qty: '',
        bonus: '',
      },
      courseForm: {
        course: '',
        bonus: '',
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
    filteredClients() {
      const q = this.searchQuery.trim().toLowerCase();
      return this.clients.filter((c) => {
        if (this.showBlockedOnly && !c.blocked) return false;
        if (!this.showBlockedOnly && c.blocked) return false;
        if (!q) return true;
        return (
            c.name.toLowerCase().includes(q) ||
            c.phone.toLowerCase().includes(q) ||
            c.status.toLowerCase().includes(q) ||
            c.courseType.toLowerCase().includes(q)
        );
      });
    },
    activeBonusInput: {
      get() {
        return this.orderTab === 'services' ? this.serviceForm.bonus : this.courseForm.bonus;
      },
      set(val) {
        if (this.orderTab === 'services') {
          this.serviceForm.bonus = val;
        } else {
          this.courseForm.bonus = val;
        }
      },
    },
    activeBonus() {
      const n = Number(this.activeBonusInput) || 0;
      return Math.max(0, Math.min(100, n));
    },
    rawTotal() {
      if (this.orderTab === 'services') {
        if (!this.serviceForm.service) return 0;
        const qty = Math.max(0, Number(this.serviceForm.qty) || 0);
        return qty * 200;
      }
      if (!this.courseForm.course) return 0;
      return 350;
    },
    discountAmount() {
      if (this.orderTab === 'services' && this.serviceForm.service === 'Массаж') {
        return Math.round(this.rawTotal * 0.05);
      }
      return 0;
    },
    finalTotal() {
      return Math.max(0, this.rawTotal - this.discountAmount - this.activeBonus);
    },
    earnedBonuses() {
      return this.finalTotal > 0 ? Math.floor(this.finalTotal * 0.05) : 0;
    },
    canConfirmOrder() {
      if (this.orderTab === 'services') {
        return Boolean(this.serviceForm.service) && (Number(this.serviceForm.qty) || 0) >= 1;
      }
      return Boolean(this.courseForm.course);
    },
  },
  methods: {
    formatMoney(val) {
      return Number(val || 0).toFixed(2);
    },
    openAddModalForClient() {
      this.orderTab = 'services';
      this.serviceForm = { service: '', qty: '', bonus: '' };
      this.courseForm = { course: '', bonus: '' };
      this.showAddServiceModal = true;
    },
    switchOrderTab(tab) {
      this.orderTab = tab;
    },
    getInitials(name) {
      return name
          .split(' ')
          .slice(0, 2)
          .map((part) => part[0])
          .join('')
          .toUpperCase();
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
      this.notify(client.blocked ? 'Клиент заблокирован' : 'Клиент разблокирован');
      this.selectedClient = null;
    },
    confirmAddOrder() {
      if (!this.canConfirmOrder) return;
      if (this.orderTab === 'courses' && this.selectedClient) {
        this.selectedClient.courseType = this.courseForm.course;
      }
      this.showAddServiceModal = false;
      this.notify(
          this.orderTab === 'services'
              ? 'Услуга успешно добавлена в список пользователя'
              : 'Курс успешно добавлен пользователю'
      );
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
}

.panel-card {
  background: #141614;
  border: 1px solid #222522;
  border-radius: 16px;
  padding: 24px 28px;
}

.kpi-figma-card {
  min-height: 190px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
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

.bronze-title {
  color: #d97706;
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

.btn-lime.btn-disabled,
.btn-lime:disabled {
  background: #2a2d2a;
  color: #6b7280;
  cursor: not-allowed;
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
}

.link-muted {
  background: none;
  border: none;
  color: #9ca3af;
  font-size: 13px;
  text-decoration: underline;
  cursor: pointer;
}

.clients-table th {
  color: #9ca3af;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 600;
  padding: 11px 14px;
  border-bottom: 1px solid #222522;
  white-space: nowrap;
}

.clients-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #1b1e1b;
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.3;
  white-space: nowrap;
}

.client-name-cell {
  color: #ffffff;
  font-size: 15px;
}

.client-row {
  cursor: pointer;
}

.client-row:hover {
  background: #191c19;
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
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
}

.page-num.active {
  background: #c8ff00;
  color: #0c0d0c;
  font-weight: 700;
}

.profile-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #232722;
  border: 1px solid #c8ff00;
  color: #c8ff00;
  font-size: 18px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.profile-name {
  font-size: 22px;
  font-weight: 700;
}

.profile-metric {
  font-size: 24px;
  font-weight: 700;
}

.profile-stat-label {
  font-size: 15px;
  color: #9ca3af;
}

.profile-stat-num {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;
}

.profile-section-title {
  font-size: 22px;
  font-weight: 600;
}

.bonus-card {
  border-radius: 14px;
  padding: 20px;
  border: 1px solid #2b2f2b;
}

.bronze-card {
  background: linear-gradient(135deg, #272219, #141614);
}

.dark-card {
  background: linear-gradient(135deg, #1b2414, #141614);
}

.kcal-ring {
  width: 82px;
  height: 82px;
  border-radius: 50%;
  border: 5px solid #f97316;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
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

.mode-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #0e100e;
  border: 1px solid #262926;
  border-radius: 8px;
  padding: 3px;
  gap: 4px;
}

.mode-btn {
  background: transparent;
  border: none;
  color: #9ca3af;
  font-size: 12px;
  font-weight: 600;
  padding: 7px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.mode-btn.active {
  background: #2c2f2c;
  color: #ffffff;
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