<template>
  <div class="sub-page">
    <div class="sub-header">
      <button type="button" class="sub-back-btn" @click="$emit('back')">
        ← Абонемент
      </button>

      <div class="sub-periods">
        <button
            v-for="p in periods"
            :key="p.key"
            type="button"
            :class="['sub-period-btn', { active: period === p.key }]"
            @click="period = p.key"
        >
          {{ p.label }}
        </button>
      </div>
    </div>

    <!-- Карточки продаж и выручки -->
    <section class="sub-cards">
      <article class="sub-card">
        <div class="sub-label">Продажа абонемента</div>
        <div class="sub-card-flex">
          <div>
            <div class="sub-value">{{ summary.sales }}</div>
            <span class="sub-badge">+14% от предыдущего периода</span>
          </div>
          <svg viewBox="0 0 130 48" class="sub-spark">
            <path
                d="M4 40 C 30 36, 52 14, 78 22 C 100 28, 112 10, 126 8"
                fill="none"
                stroke="#c8ff00"
                stroke-width="2.5"
                stroke-linecap="round"
            />
          </svg>
        </div>
      </article>

      <article class="sub-card">
        <div class="sub-label">Выручка</div>
        <div class="sub-card-flex">
          <div>
            <div class="sub-value">{{ summary.revenue }} TJS</div>
            <span class="sub-badge">+18% от предыдущего периода</span>
          </div>
          <svg viewBox="0 0 130 48" class="sub-spark">
            <path
                d="M4 38 C 26 18, 56 30, 84 16 C 102 8, 114 12, 126 6"
                fill="none"
                stroke="#c8ff00"
                stroke-width="2.5"
                stroke-linecap="round"
            />
          </svg>
        </div>
      </article>
    </section>

    <!-- График динамики -->
    <section class="sub-card sub-block">
      <div class="sub-chart-top">
        <span class="sub-label">Динамика продаж</span>
        <span class="sub-year">{{ periodTitle }}</span>
      </div>

      <svg viewBox="0 0 880 190" class="sub-chart">
        <line x1="45" y1="25" x2="860" y2="25" class="sub-grid" />
        <line x1="45" y1="65" x2="860" y2="65" class="sub-grid" />
        <line x1="45" y1="105" x2="860" y2="105" class="sub-grid" />
        <line x1="45" y1="145" x2="860" y2="145" class="sub-grid" />

        <path
            :d="chartPath"
            fill="none"
            stroke="#ef4444"
            stroke-width="2.5"
            stroke-linecap="round"
        />

        <g class="sub-axis">
          <text
              v-for="(label, idx) in xLabels"
              :key="label"
              :x="45 + idx * (815 / Math.max(xLabels.length - 1, 1))"
              y="175"
              text-anchor="middle"
          >
            {{ label }}
          </text>
        </g>
      </svg>
    </section>

    <!-- Таблица покупок -->
    <section class="sub-card sub-block">
      <div class="sub-table-wrap">
        <table class="sub-table">
          <thead>
          <tr>
            <th @click="sortBy('name')">ФИО ↕</th>
            <th>Телефон</th>
            <th @click="sortBy('qty')">Кол-во ↕</th>
            <th @click="sortBy('price')">Цена ↕</th>
            <th>Скидка</th>
            <th @click="sortBy('finalPrice')">Цена со % ↕</th>
            <th>Дата покупки</th>
          </tr>
          </thead>
          <tbody>
          <tr v-for="item in visibleRows" :key="item.id">
            <td>{{ item.name }}</td>
            <td class="sub-muted">{{ item.phone }}</td>
            <td>{{ item.qty }}</td>
            <td>{{ item.price }} TJS</td>
            <td class="sub-discount">{{ item.discount }}</td>
            <td class="sub-lime">{{ item.finalPrice }} TJS</td>
            <td class="sub-muted">{{ item.date }}</td>
          </tr>
          </tbody>
        </table>
      </div>

      <div class="sub-footer" v-if="visibleRows.length < sortedRows.length">
        <button type="button" class="sub-more-btn" @click="visibleCount += 5">
          Ещё
        </button>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'SubscriptionView',
  emits: ['back'],
  data() {
    return {
      period: 'year',
      visibleCount: 6,
      sortKey: null,
      sortAsc: true,
      periods: [
        { key: 'week', label: 'Неделя' },
        { key: 'month', label: 'Месяц' },
        { key: 'year', label: 'Год' },
      ],
      rows: [
        { id: 1, name: 'Азиза Султанова', phone: '92 000 00 00', qty: 15, price: 500, discount: '-5%', finalPrice: 480, date: '05.11.2023' },
        { id: 2, name: 'Мадина Каримова', phone: '93 512 44 10', qty: 12, price: 500, discount: '-5%', finalPrice: 480, date: '06.11.2023' },
        { id: 3, name: 'Зарина Рахмонова', phone: '90 118 22 34', qty: 20, price: 500, discount: '-10%', finalPrice: 450, date: '08.11.2023' },
        { id: 4, name: 'Сабрина Назарова', phone: '91 804 19 77', qty: 10, price: 500, discount: '0%', finalPrice: 500, date: '10.11.2023' },
        { id: 5, name: 'Нигора Шарипова', phone: '98 700 61 25', qty: 15, price: 500, discount: '-5%', finalPrice: 480, date: '12.11.2023' },
        { id: 6, name: 'Парвина Олимова', phone: '92 441 88 09', qty: 8, price: 500, discount: '0%', finalPrice: 500, date: '14.11.2023' },
        { id: 7, name: 'Рухшона Мирзоева', phone: '93 902 15 63', qty: 15, price: 500, discount: '-5%', finalPrice: 480, date: '16.11.2023' },
        { id: 8, name: 'Дилноза Хакимова', phone: '90 321 74 51', qty: 12, price: 500, discount: '-5%', finalPrice: 480, date: '18.11.2023' },
      ],
    };
  },
  computed: {
    periodTitle() {
      if (this.period === 'week') return 'Текущая неделя';
      if (this.period === 'month') return 'Ноябрь';
      return '2023 г.';
    },
    summary() {
      if (this.period === 'week') return { sales: '420', revenue: '18 400' };
      if (this.period === 'month') return { sales: '1 850', revenue: '64 200' };
      return { sales: '15 000', revenue: '122 523' };
    },
    xLabels() {
      if (this.period === 'week') return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
      if (this.period === 'month') return ['1', '5', '10', '15', '20', '25', '30'];
      return ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    },
    chartPath() {
      if (this.period === 'week') return 'M45 125 Q 190 95, 330 105 T 610 62 T 860 45';
      if (this.period === 'month') return 'M45 135 Q 210 115, 380 88 T 650 70 T 860 48';
      return 'M45 138 C 160 132, 260 118, 380 102 C 510 85, 650 64, 860 36';
    },
    sortedRows() {
      const list = [...this.rows];
      if (!this.sortKey) return list;
      return list.sort((a, b) => {
        const valA = a[this.sortKey];
        const valB = b[this.sortKey];
        if (typeof valA === 'string') {
          return this.sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        return this.sortAsc ? valA - valB : valB - valA;
      });
    },
    visibleRows() {
      return this.sortedRows.slice(0, this.visibleCount);
    },
  },
  methods: {
    sortBy(key) {
      if (this.sortKey === key) {
        this.sortAsc = !this.sortAsc;
      } else {
        this.sortKey = key;
        this.sortAsc = true;
      }
    },
  },
};
</script>

<style scoped>
.sub-page {
  color: #ffffff;
  font-family: 'Inter', sans-serif;
}

.sub-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.sub-back-btn {
  background: transparent;
  border: none;
  color: #ffffff;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
}

.sub-periods {
  display: flex;
  gap: 6px;
}

.sub-period-btn {
  background: #141614;
  border: 1px solid #242724;
  color: #9ca3af;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
}

.sub-period-btn.active {
  border-color: #c8ff00;
  color: #c8ff00;
}

.sub-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.sub-card {
  background: #141614;
  border: 1px solid #222522;
  border-radius: 16px;
  padding: 20px;
}

.sub-block {
  margin-top: 16px;
}

.sub-label {
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 12px;
}

.sub-card-flex {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.sub-value {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 8px;
}

.sub-badge {
  display: inline-block;
  background: rgba(200, 255, 0, 0.12);
  color: #c8ff00;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 6px;
}

.sub-spark {
  width: 120px;
  height: 44px;
}

.sub-chart-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.sub-year {
  font-size: 13px;
  font-weight: 600;
  color: #c8ff00;
}

.sub-chart {
  width: 100%;
  height: auto;
  display: block;
}

.sub-grid {
  stroke: #232623;
  stroke-width: 1;
}

.sub-axis text {
  fill: #7b807b;
  font-size: 11px;
}

.sub-table-wrap {
  overflow-x: auto;
}

.sub-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.sub-table th {
  text-align: left;
  color: #9ca3af;
  font-weight: 500;
  padding: 10px 12px;
  border-bottom: 1px solid #222522;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
}

.sub-table td {
  padding: 12px;
  border-bottom: 1px solid #1b1e1b;
  white-space: nowrap;
}

.sub-muted {
  color: #9ca3af;
}

.sub-discount {
  color: #f97316;
}

.sub-lime {
  color: #c8ff00;
  font-weight: 600;
}

.sub-footer {
  display: flex;
  justify-content: center;
  padding-top: 16px;
}

.sub-more-btn {
  background: #1c1f1c;
  border: 1px solid #c8ff00;
  color: #c8ff00;
  border-radius: 8px;
  padding: 8px 24px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 820px) {
  .sub-cards {
    grid-template-columns: 1fr;
  }
}
</style>