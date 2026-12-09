<template>
  <div class="client-profile">
    <!-- Уведомление в стиле Figma -->
    <div v-if="localToast" :class="['figma-toast', { error: localToast.type === 'error' }]">
      <div class="figma-toast-icon">✕</div>
      <div class="figma-toast-body">
        <div class="figma-toast-title">{{ localToast.title }}</div>
        <div class="figma-toast-text">{{ localToast.text }}</div>
      </div>
      <button type="button" class="figma-toast-close" @click="localToast = null" aria-label="Закрыть">
        ✕
      </button>
    </div>

    <!-- Верхняя стрелка назад -->
    <div class="mb-3">
      <button
          type="button"
          class="figma-back-arrow"
          @click="$emit('back')"
          title="Назад к списку клиентов"
          aria-label="Назад"
      >
        ‹
      </button>
    </div>

    <!-- Карточка профиля -->
    <div class="figma-profile-hero mb-4">
      <div class="profile-menu-wrap" @click.stop>
        <button
            type="button"
            class="profile-more-btn"
            @click="menuOpen = !menuOpen"
            title="Действия с клиентом"
            aria-label="Действия"
        >
          ⋮
        </button>

        <div v-if="menuOpen" class="figma-dropdown-menu">
          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('addService')">
            <span>Добавить услугу</span>
            <span class="item-icon">⊕</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('editProfile')">
            <span>Ред. профиль</span>
            <span class="item-icon">✎</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('toggleBlock')">
            <span>{{ client.blocked ? 'Разблокировать' : 'Заблокировать' }}</span>
            <span class="item-icon">⊘</span>
          </button>

          <button type="button" class="dropdown-item-btn danger" @click="handleMenuAction('deleteClient')">
            <span>Удалить</span>
            <span class="item-icon">🗑</span>
          </button>

          <div class="dropdown-divider"></div>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('deposit')">
            <span>Пополнить счёт</span>
            <span class="item-icon">⎋</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('withdraw')">
            <span>Снять деньги</span>
            <span class="item-icon">⎋</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('upgradeCard')">
            <span>Повысить карту</span>
            <span class="item-icon">↰</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('downgradeCard')">
            <span>Понизить карту</span>
            <span class="item-icon">↳</span>
          </button>

          <button type="button" class="dropdown-item-btn" @click="handleMenuAction('pinCard')">
            <span>Закрепить карту</span>
            <span class="item-icon">👑</span>
          </button>
        </div>
      </div>

      <div class="profile-hero-inner">
        <div class="profile-identity-group">
          <div class="profile-avatar">{{ getInitials(client.name) }}</div>
          <div class="profile-info-box">
            <div class="profile-name text-uppercase text-truncate">{{ client.name }}</div>
            <div class="profile-phone">+992 {{ client.phone }}</div>
          </div>
        </div>

        <div class="profile-params-row">
          <button
              type="button"
              :class="['param-box', { active: activeParam === 'age' }]"
              @click="activeParam = 'age'"
          >
            <span class="param-box-title">Возраст</span>
            <span class="param-box-val">{{ client.age || 25 }}</span>
            <span class="param-underline lime"></span>
          </button>

          <button
              type="button"
              :class="['param-box', { active: activeParam === 'height'  }]"
              @click="activeParam = 'height'"
          >
            <span class="param-box-title">Рост</span>
            <span class="param-box-val">{{ client.height || 170 }}</span>
            <span class="param-underline lime"></span>
          </button>

          <button
              type="button"
              :class="['param-box', { active: activeParam === 'weight' }]"
              @click="activeParam = 'weight'"
          >
            <span class="param-box-title">Вес</span>
            <span class="param-box-val">{{ client.weight || 80 }}</span>
            <span class="param-underline lime"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- 4 карточки метрик -->
    <div class="row g-4 mb-5">
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="figma-metric-card">
          <div class="figma-metric-title">Курсы групповые</div>
          <div class="figma-metric-course text-center">{{ currentCourseLabel }}</div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="figma-metric-card">
          <div class="figma-metric-title">Абонемент</div>
          <div class="figma-metric-num text-center">{{ client.subscriptionCount }}</div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="figma-metric-card">
          <div class="figma-metric-title">Танцы</div>
          <div class="figma-metric-num text-center">18</div>
        </div>
      </div>

      <div class="col-12 col-sm-6 col-xl-3">
        <div class="figma-metric-card">
          <div class="figma-metric-title">Массаж</div>
          <div class="figma-metric-num text-center">15</div>
        </div>
      </div>
    </div>

    <!-- Блок Карты -->
    <div class="mb-5">
      <h2 class="figma-section-heading mb-4">Карты</h2>
      <div class="row g-4">
        <div class="col-12 col-md-6">
          <div class="bonus-card bronze-card">
            <div class="medal-badge" aria-hidden="true">🏅</div>
            <div class="fw-bold fs-4 bronze-title text-uppercase">
              {{ client.status || 'BRONZE' }}
            </div>
            <div class="fw-bold fs-2 mt-1 mb-4">{{ cardBalance }} TJS</div>
            <div class="card-holder-name text-uppercase">{{ client.name }}</div>
            <div class="card-holder-sub">012 345 678 9012</div>
          </div>
        </div>

        <div class="col-12 col-md-6">
          <div class="bonus-card dark-card">
            <div class="fw-bold fs-2 lime-text text-uppercase mb-4">20 БОНУСОВ</div>
            <div class="card-holder-name text-uppercase mt-auto">{{ client.name }}</div>
            <div class="card-holder-sub">222 444 555 3333</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Блок Тренировки -->
    <div class="panel-card mb-5">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <h2 class="figma-section-heading m-0">Тренировки</h2>
        <span class="text-secondary fw-semibold">Урок 5</span>
      </div>

      <div class="d-flex align-items-center justify-content-center gap-4 mb-4">
        <button type="button" class="month-nav-btn" aria-label="Предыдущий месяц">‹</button>
        <span class="lime-text fw-semibold fs-5">Октябрь</span>
        <button type="button" class="month-nav-btn" aria-label="Следующий месяц">›</button>
      </div>

      <div class="days-strip mb-4">
        <div
            v-for="day in scheduleDays"
            :key="day.num"
            :class="['day-pill', { active: day.active, alert: day.alert }]"
        >
          <span class="day-weekday">{{ day.week }}</span>
          <span class="day-number">{{ day.num }}</span>
        </div>
      </div>

      <div class="row g-4 align-items-center pt-2">
        <div class="col-12 col-lg-5 d-flex align-items-center gap-3">
          <div class="kcal-ring">
            <div class="fw-bold fs-4">652</div>
            <div class="small text-secondary">ккал</div>
          </div>
          <div class="d-flex flex-column gap-2 small">
            <div class="mini-stat-row">
              <span class="mini-dot lime"></span>
              <span>Шаги <strong>6540</strong></span>
            </div>
            <div class="mini-stat-row">
              <span class="mini-dot blue"></span>
              <span>Дистанция <strong>2 км</strong></span>
            </div>
            <div class="mini-stat-row">
              <span class="mini-dot pink"></span>
              <span>Время <strong>45 мин</strong></span>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-7">
          <div class="row g-2">
            <div v-for="n in 8" :key="n" class="col-6 col-sm-3 d-flex">
              <div class="warmup-chip">Разогрев перед тренировкой</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Блок Транзакции -->
    <div class="mb-5">
      <h2 class="figma-section-heading mb-4">Транзакции</h2>
      <div class="row g-4">
        <div class="col-12 col-xl-6">
          <div class="tx-card">
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div class="d-flex align-items-center gap-2 fw-bold fs-5">
                <span class="tx-icon-badge lime">🏋️</span>
                <span>Кардио нагрузки, Группа</span>
              </div>
              <span class="lime-text fw-semibold small">Абонемент: 12 · Осталось: 6</span>
            </div>
            <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 small">
              <div>
                <div class="text-secondary">Цена: <span class="text-white">580с</span></div>
                <div class="text-white fw-semibold mt-1">Итого: 452с</div>
              </div>
              <div>
                <div class="text-secondary">Скидка: <span class="text-success">48с (-5%)</span></div>
                <div class="text-secondary mt-1">Бонусы: <span class="text-success">+5</span></div>
              </div>
              <div class="text-end text-secondary">
                <div>с 10.12.2023</div>
                <div>до 10.01.2024</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-xl-6">
          <div class="tx-card">
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div class="d-flex align-items-center gap-2 fw-bold fs-5">
                <span class="tx-icon-badge lime">🏋️</span>
                <span>Кардио нагрузки, Группа</span>
              </div>
              <span class="lime-text fw-semibold small">Абонемент: 12 · Осталось: 6</span>
            </div>
            <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 small">
              <div>
                <div class="text-secondary">Цена: <span class="text-white">500с</span></div>
                <div class="text-white fw-semibold mt-1">Итого: 500с</div>
              </div>
              <div>
                <div class="text-secondary">Скидка:</div>
                <div class="text-secondary mt-1">
                  Бонусы: <span class="text-danger">-12</span>/<span class="text-success">+5</span>
                </div>
              </div>
              <div class="text-end text-secondary">
                <div>с 10.12.2023</div>
                <div>до 10.01.2024</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-xl-6">
          <div class="tx-card">
            <div class="d-flex align-items-center gap-2 fw-bold fs-5 mb-2">
              <span class="tx-icon-badge lime">🎁</span>
              <span>Кардио нагрузки, Индивид</span>
            </div>
            <div class="d-flex align-items-end justify-content-between gap-2 small">
              <div class="lime-text">
                Подарочный курс от нашего центра в честь праздника - 8 Марта!
              </div>
              <div class="text-end text-secondary flex-shrink-0">
                <div>с 10.12.2023</div>
                <div>до 10.01.2024</div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-xl-6">
          <div class="tx-card">
            <div class="d-flex align-items-center gap-2 fw-bold fs-5 mb-2">
              <span class="tx-icon-badge orange">↗</span>
              <span>Снятие наличных</span>
            </div>
            <div class="d-flex align-items-end justify-content-between gap-2 small">
              <div class="text-secondary">
                Снятие наличных в размере 100 TJS по причине отмены курсов
              </div>
              <div class="text-end text-secondary flex-shrink-0">
                10.01.2024
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Модалка подтверждения удаления / блокировки как в Figma -->
    <div v-if="confirmModal" class="modal-backdrop" @click.self="confirmModal = null">
      <div class="confirm-modal-card">
        <div class="confirm-alert-icon">!</div>

        <h2 class="confirm-title">
          {{
            confirmModal === 'delete'
                ? 'Вы действительно хотите удалить этого пользователя?'
                : 'Вы действительно хотите заблокировать этого пользователя?'
          }}
        </h2>

        <p v-if="confirmModal === 'delete'" class="confirm-subtitle">
          При удалении пользователя аккаунт и все данные будут уничтожены
        </p>

        <template v-if="confirmModal === 'delete'">
          <div class="confirm-summary-list">
            <div class="confirm-summary-row">
              <span class="text-secondary">Абонемент:</span>
              <span class="lime-text fw-semibold">{{ client.subscriptionCount || 12 }}</span>
            </div>
            <div class="confirm-summary-row">
              <span class="text-secondary">Массаж:</span>
              <span class="lime-text fw-semibold">5</span>
            </div>
            <div class="confirm-summary-row">
              <span class="text-secondary">Танцы:</span>
              <span class="lime-text fw-semibold">10</span>
            </div>
            <div class="confirm-summary-row">
              <span class="text-secondary">Йога:</span>
              <span class="lime-text fw-semibold">8</span>
            </div>
          </div>
        </template>

        <template v-else>
          <div class="text-start mb-3">
            <label class="block-reason-label mb-2">Причина блокировки</label>
            <textarea
                v-model="blockReason"
                maxlength="150"
                rows="4"
                class="block-reason-textarea"
                placeholder="Укажите причину блокировки"
            ></textarea>
            <div class="block-reason-counter">{{ 150 - blockReason.length }} символов</div>
          </div>

          <div class="confirm-courses-list">
            <div class="confirm-course-row">
              <span class="text-secondary">Курсы (индивид):</span>
              <span class="lime-text fw-semibold">Кардио нагрузки</span>
            </div>
            <div class="confirm-course-row">
              <span class="text-secondary">Курсы (группа):</span>
              <span class="lime-text fw-semibold">Силовые нагрузки</span>
            </div>
          </div>
        </template>

        <div class="confirm-actions">
          <button type="button" class="confirm-cancel-btn" @click="confirmModal = null">
            Отмена
          </button>
          <button
              type="button"
              class="confirm-danger-btn"
              @click="confirmModal === 'delete' ? submitDeleteClient() : submitBlockClient()"
          >
            {{ confirmModal === 'delete' ? 'Удалить' : 'Заблокировать' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Модалка редактирования профиля -->
    <div v-if="showEditModal" class="modal-backdrop" @click.self="showEditModal = false">
      <div class="modal-card">
        <h2 class="h6 fw-bold text-uppercase text-center mb-3">Ред. профиль</h2>
        <form @submit.prevent="saveProfileEdit">
          <div class="mb-2">
            <label class="form-label small text-secondary">ФИО</label>
            <input v-model="editForm.name" type="text" class="dark-input" required />
          </div>
          <div class="mb-2">
            <label class="form-label small text-secondary">Телефон</label>
            <input v-model="editForm.phone" type="text" class="dark-input" required />
          </div>
          <div class="row g-2 mb-3">
            <div class="col-4">
              <label class="form-label small text-secondary">Возраст</label>
              <input v-model="editForm.age" type="number" class="dark-input" />
            </div>
            <div class="col-4">
              <label class="form-label small text-secondary">Рост</label>
              <input v-model="editForm.height" type="number" class="dark-input" />
            </div>
            <div class="col-4">
              <label class="form-label small text-secondary">Вес</label>
              <input v-model="editForm.weight" type="number" class="dark-input" />
            </div>
          </div>
          <div class="d-flex justify-content-end gap-2">
            <button type="button" class="btn-dark-outline" @click="showEditModal = false">Отмена</button>
            <button type="submit" class="btn-lime">Сохранить</button>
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
            <div class="lime-text">{{ cardBalance }} TJS</div>
            <div class="lime-text mt-1">100</div>
          </div>
        </div>

        <div class="mode-switch mb-3">
          <button
              type="button"
              :class="['mode-btn', { active: orderTab === 'services' }]"
              @click="orderTab = 'services'"
          >
            Услуги
          </button>
          <button
              type="button"
              :class="['mode-btn', { active: orderTab === 'courses' }]"
              @click="orderTab = 'courses'"
          >
            Курсы
          </button>
        </div>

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
  </div>
</template>

<script>
export default {
  name: 'ClientProfileView',
  props: {
    client: {
      type: Object,
      required: true,
    },
  },
  emits: ['back', 'toggle-block', 'delete-client', 'notify'],
  data() {
    return {
      menuOpen: false,
      activeParam: 'age',
      cardBalance: 500,
      confirmModal: null,
      blockReason: '',
      localToast: null,
      toastTimer: null,
      showAddServiceModal: false,
      showEditModal: false,
      orderTab: 'services',
      editForm: {
        name: '',
        phone: '',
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
      scheduleDays: [
        { week: 'Пн', num: 1, active: false, alert: false },
        { week: 'Вт', num: 2, active: false, alert: false },
        { week: 'Ср', num: 3, active: false, alert: false },
        { week: 'Чт', num: 4, active: false, alert: false },
        { week: 'Пт', num: 5, active: true, alert: false },
        { week: 'Сб', num: 6, active: false, alert: false },
        { week: 'Вс', num: 7, active: false, alert: false },
        { week: 'Пн', num: 8, active: false, alert: false },
        { week: 'Вт', num: 9, active: false, alert: false },
        { week: 'Ср', num: 10, active: false, alert: false },
        { week: 'Чт', num: 11, active: false, alert: false },
        { week: 'Пт', num: 12, active: false, alert: false },
        { week: 'Сб', num: 13, active: false, alert: false },
        { week: 'Вс', num: 14, active: false, alert: false },
        { week: 'Пн', num: 15, active: false, alert: false },
        { week: 'Вт', num: 16, active: false, alert: false },
        { week: 'Чт', num: 17, active: false, alert: false },
      ],
    };
  },
  computed: {
    currentCourseLabel() {
      return this.client.courseType === 'Кардио'
          ? 'Кардио нагрузки'
          : this.client.courseType || 'Кардио нагрузки';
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
  mounted() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    window.addEventListener('click', this.closeMenu);
  },
  beforeUnmount() {
    window.removeEventListener('click', this.closeMenu);
    if (this.toastTimer) clearTimeout(this.toastTimer);
  },

  methods: {
    showFigmaToast(title, text, type = 'error') {
      this.localToast = { title, text, type };
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.localToast = null;
      }, 4000);
    },
    closeMenu() {
      this.menuOpen = false;
    },
    handleMenuAction(action) {
      this.menuOpen = false;
      const tiers = ['Bronze', 'Silver', 'Gold'];
      const currentIdx = tiers.indexOf(this.client.status || 'Bronze');

      if (action === 'addService') {
        this.openAddOrderModal();
      } else if (action === 'editProfile') {
        this.editForm = {
          name: this.client.name || '',
          phone: this.client.phone || '',
          age: this.client.age || '',
          height: this.client.height || '',
          weight: this.client.weight || '',
        };
        this.showEditModal = true;
      } else if (action === 'toggleBlock') {
        if (this.client.blocked) {
          this.$emit('toggle-block', this.client);
          this.showFigmaToast('Пользователь разблокирован', 'Доступ к аккаунту восстановлен', 'error');
        } else {
          this.blockReason = '';
          this.confirmModal = 'block';
        }
      } else if (action === 'deleteClient') {
        this.confirmModal = 'delete';
      } else if (action === 'deposit') {
        this.cardBalance += 100;
        this.$emit('notify', 'Счёт пополнен на 100 TJS');
      } else if (action === 'withdraw') {
        this.cardBalance = Math.max(0, this.cardBalance - 100);
        this.$emit('notify', 'Снято 100 TJS со счёта карты');
      } else if (action === 'upgradeCard') {
        const nextIdx = Math.min(tiers.length - 1, currentIdx + 1);
        this.client.status = tiers[nextIdx];
        this.$emit('notify', `Карта повышена до ${this.client.status}`);
      } else if (action === 'downgradeCard') {
        const prevIdx = Math.max(0, currentIdx - 1);
        this.client.status = tiers[prevIdx];
        this.$emit('notify', `Карта понижена до ${this.client.status}`);
      } else if (action === 'pinCard') {
        this.$emit('notify', `Карта ${this.client.status} закреплена`);
      }
    },
    submitDeleteClient() {
      this.confirmModal = null;
      this.$emit('delete-client', this.client);
    },
    submitBlockClient() {
      this.confirmModal = null;
      this.$emit('toggle-block', this.client, this.blockReason.trim());
      this.showFigmaToast(
          'Пользователь заблокирован',
          'Пользователь был успешно заблокирован',
          'error'
      );
    },
    saveProfileEdit() {
      this.client.name = this.editForm.name.trim() || this.client.name;
      this.client.phone = this.editForm.phone.trim() || this.client.phone;
      this.client.age = this.editForm.age;
      this.client.height = this.editForm.height;
      this.client.weight = this.editForm.weight;
      this.showEditModal = false;
      this.$emit('notify', 'Профиль клиента обновлён');
    },
    formatMoney(val) {
      return Number(val || 0).toFixed(2);
    },
    openAddOrderModal() {
      this.orderTab = 'services';
      this.serviceForm = { service: '', qty: '', bonus: '' };
      this.courseForm = { course: '', bonus: '' };
      this.showAddServiceModal = true;
    },
    getInitials(name) {
      return String(name || '')
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join('')
          .toUpperCase();
    },
    confirmAddOrder() {
      if (!this.canConfirmOrder) return;
      if (this.orderTab === 'courses') {
        this.client.courseType = this.courseForm.course;
      }
      this.showAddServiceModal = false;
      this.$emit(
          'notify',
          this.orderTab === 'services'
              ? 'Услуга успешно добавлена в список пользователя'
              : 'Курс успешно добавлен пользователю'
      );
    },
  },
};
</script>

<style scoped>
.client-profile {
  position: relative;
  font-family: 'Montserrat', sans-serif;
  color: #ffffff;
  padding-bottom: 32px;
}

.figma-toast {
  position: fixed;
  top: 76px;
  right: 48px;
  width: 480px;
  max-width: calc(100vw - 32px);
  min-height: 112px;
  background: radial-gradient(circle at 28% 50%, rgba(239, 68, 68, 0.24), transparent 55%),
  #1c1c1e;
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: 20px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 18px;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7);
  z-index: 65;
}

.figma-toast-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ef4444;
  color: #141416;
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.figma-toast-body {
  flex: 1;
  min-width: 0;
}

.figma-toast-title {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.2;
  color: #ffffff;
  margin-bottom: 4px;
}

.figma-toast-text {
  font-size: 14px;
  line-height: 1.35;
  color: #d1d5db;
}

.figma-toast-close {
  align-self: flex-start;
  background: none;
  border: none;
  color: #e5e7eb;
  font-size: 16px;
  line-height: 1;
  padding: 2px;
  cursor: pointer;
}

.figma-toast-close:hover {
  color: #ffffff;
}

.figma-back-arrow {
  background: none;
  border: none;
  color: #ffffff;
  font-size: 32px;
  line-height: 1;
  padding: 0 6px 2px 0;
  cursor: pointer;
}

.figma-back-arrow:hover {
  color: #c8ff00;
}

.figma-profile-hero {
  position: relative;
  width: 100%;
  min-height: 254px;
  background: #141614;
  border: 1px solid #222522;
  border-radius: 50px;
  padding: 36px 42px;
  margin-bottom: 32px;
  display: flex;
  align-items: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.figma-profile-hero:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.profile-hero-inner {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.profile-identity-group {
  display: flex;
  align-items: center;
  gap: 20px;
  min-width: 0;
}

.profile-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 2px solid #c8ff00;
  color: #c8ff00;
  font-weight: 700;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.profile-info-box {
  min-width: 0;
  max-width: 347px;
}

.profile-name {
  font-size: 32px;
  font-weight: 700;
  color: #ffffff;
}

.profile-phone {
  font-size: 28px;
  font-weight: 600;
  color: #c8ff00;
  margin-top: 4px;
}

.profile-params-row {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}
.param-box {
  min-width: 96px;
  background: #141614;
  border: 1px solid transparent;   /* было: border: 1px solid #282c28; */
  border-radius: 16px;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.param-box-title {
  font-size: 20px;
  color: #9ca3af;
}

.param-box-val {
  font-size: 35px;
  font-weight: 700;
  color: #ffffff;
  min-height: 28px;
}

.profile-menu-wrap {
  position: absolute;
  top: 22px;
  right: 28px;
  z-index: 25;
}

.profile-more-btn {
  background: transparent;
  border: none;
  color: #e5e7eb;
  font-size: 20px;
  line-height: 1;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
}

.profile-more-btn:hover {
  background: #252825;
  color: #c8ff00;
}

.figma-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 220px;
  background: #161816;
  border: 1px solid #2b2f2b;
  border-radius: 14px;
  padding: 8px;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);
  z-index: 30;
}



.dropdown-item-btn {
  width: 100%;
  background: transparent;
  border: none;
  color: #e5e7eb;
  font-size: 13px;
  padding: 8px 10px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}

.dropdown-item-btn:hover {
  background: #232722;
  color: #c8ff00;
}

.dropdown-item-btn.danger:hover {
  color: #ef4444;
}

.dropdown-divider {
  height: 1px;
  background: #262926;
  margin: 6px 0;
}

.figma-section-heading {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
}

.figma-metric-card {
  height: 100%;
  min-height: 170px;
  background: #141614;
  border: 1px solid #222522;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.figma-metric-card:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.figma-metric-title {
  font-size: 16px;
  font-weight: 500;
  color: #e5e7eb;
}

.figma-metric-course {
  font-size: 24px;
  font-weight: 700;
  color: #c8ff00;
  line-height: 1.25;
  margin: auto 0;
}

.figma-metric-num {
  font-size: 46px;
  font-weight: 700;
  color: #c8ff00;
  line-height: 1;
  margin: auto 0;
}

.panel-card {
  width: 100%;
  background: #141614;
  border: 1px solid #222522;
  border-radius: 24px;
  padding: 28px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.panel-card:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.bonus-card {
  position: relative;
  width: 100%;
  min-height: 210px;
  border-radius: 22px;
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  border: 1px solid #282c28;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.bonus-card:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.bonus-card:hover .medal-badge {
  transform: scale(1.12) rotate(-8deg);
  transition: transform 0.25s ease;
}

.bronze-card {
  background: linear-gradient(135deg, #271e14 0%, #141614 100%);
}

.dark-card {
  background: #141614;
}

.medal-badge {
  position: absolute;
  top: 22px;
  right: 24px;
  font-size: 28px;
  transition: transform 0.25s ease;
}

.bronze-title {
  color: #f59e0b;
}

.lime-text {
  color: #c8ff00;
}

.card-holder-name {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.card-holder-sub {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
}

.month-nav-btn {
  background: transparent;
  border: none;
  color: #d1d5db;
  font-size: 22px;
  cursor: pointer;
}

.month-nav-btn:hover {
  color: #c8ff00;
}

.days-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: 8px;
}

.day-pill {
  background: #1a1d1a;
  border: 1px solid #262926;
  border-radius: 12px;
  padding: 8px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.day-pill:hover {
  transform: translateY(-4px);
  border-color: #c8ff00;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.45), 0 0 12px rgba(200, 255, 0, 0.14);
}

.day-pill.active {
  background: #c8ff00;
  color: #0c0d0c;
  border-color: #c8ff00;
  font-weight: 700;
}

.day-pill.alert {
  border-color: #ef4444;
}

.day-weekday {
  font-size: 11px;
  opacity: 0.75;
}

.day-number {
  font-size: 14px;
  font-weight: 600;
}

.kcal-ring {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  border: 4px solid #c8ff00;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.kcal-ring:hover {
  transform: scale(1.06);
  box-shadow: 0 0 20px rgba(200, 255, 0, 0.22);
}

.mini-stat-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mini-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.mini-dot.lime {
  background: #c8ff00;
}

.mini-dot.blue {
  background: #3b82f6;
}

.mini-dot.pink {
  background: #ec4899;
}

.warmup-chip {
  width: 100%;
  height: 100%;
  min-height: 62px;
  background: #1a1d1a;
  border: 1px solid #262926;
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 12px;
  color: #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.warmup-chip:hover {
  transform: translateY(-4px);
  border-color: #c8ff00;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.45), 0 0 12px rgba(200, 255, 0, 0.14);
}

.tx-card {
  height: 100%;
  background: #141614;
  border: 1px solid #222522;
  border-radius: 20px;
  padding: 22px 24px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.tx-card:hover {
  transform: translateY(-6px);
  border-color: #c8ff00;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.55), 0 0 22px rgba(200, 255, 0, 0.14);
}

.tx-icon-badge {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.tx-icon-badge.lime {
  background: rgba(200, 255, 0, 0.15);
}

.tx-icon-badge.orange {
  background: rgba(249, 115, 22, 0.18);
  color: #f97316;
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

.modal-card,
.confirm-modal-card {
  background: #161816;
  border: 1px solid #2a2e2a;
  border-radius: 20px;
  padding: 24px;
  width: 420px;
  max-width: 100%;
  color: #ffffff;
}

.confirm-modal-card {
  text-align: center;
}

.confirm-alert-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.16);
  color: #ef4444;
  font-size: 22px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.confirm-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 10px;
}

.confirm-subtitle {
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 16px;
}

.confirm-summary-list,
.confirm-courses-list {
  background: #111311;
  border: 1px solid #222522;
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 18px;
  text-align: left;
  font-size: 13px;
}

.confirm-summary-row,
.confirm-course-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
}

.block-reason-label {
  display: block;
  font-size: 13px;
  color: #d1d5db;
}

.block-reason-textarea {
  width: 100%;
  background: #0e100e;
  border: 1px solid #262926;
  color: #ffffff;
  border-radius: 10px;
  padding: 10px;
  font-size: 13px;
  resize: vertical;
}

.block-reason-counter {
  font-size: 11px;
  color: #9ca3af;
  text-align: right;
  margin-top: 4px;
}

.confirm-actions {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.confirm-cancel-btn {
  background: #232722;
  color: #d1d5db;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  cursor: pointer;
}

.confirm-danger-btn {
  background: #ef4444;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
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

.btn-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.mode-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.mode-btn {
  background: #1b1e1b;
  border: 1px solid #2b2f2b;
  color: #9ca3af;
  border-radius: 8px;
  padding: 7px 10px;
  font-size: 13px;
  cursor: pointer;
}

.mode-btn.active {
  background: #c8ff00;
  color: #0c0d0c;
  border-color: #c8ff00;
  font-weight: 700;
}

.summary-box {
  background: #101210;
  border: 1px solid #222522;
  border-radius: 12px;
  padding: 12px;
}

.param-underline {
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: #d1d5db;
  margin-top: 4px;
}

.param-underline.lime {
  background: #c8ff00;
}
</style>