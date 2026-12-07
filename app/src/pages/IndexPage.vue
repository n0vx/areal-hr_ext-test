<template>
  <q-page class="q-pa-md">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-7">
        <q-card>
          <q-card-section>
            <div class="text-h5">HR Ext</div>
            <div class="text-subtitle2 text-grey-8">
              Учёт сотрудников в нескольких организациях
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section>
            <div class="text-subtitle1 q-mb-sm">Состояние окружения</div>

            <q-list dense>
              <q-item>
                <q-item-section avatar>
                  <q-icon :name="apiIcon" :color="apiColor" />
                </q-item-section>
                <q-item-section>API</q-item-section>
                <q-item-section side>{{ apiStatus }}</q-item-section>
              </q-item>

              <q-item>
                <q-item-section avatar>
                  <q-icon :name="dbIcon" :color="dbColor" />
                </q-item-section>
                <q-item-section>PostgreSQL</q-item-section>
                <q-item-section side>{{ dbStatus }}</q-item-section>
              </q-item>
            </q-list>

            <div class="text-caption text-grey-7 q-mt-sm">
              GET /api/health → {{ rawResponse }}
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-5">
        <q-card>
          <q-card-section>
            <div class="text-subtitle1">Готовность этапов</div>
          </q-card-section>

          <q-list dense>
            <q-item v-for="step in steps" :key="step.week">
              <q-item-section avatar>
                <q-icon
                  :name="step.done ? 'check_circle' : 'radio_button_unchecked'"
                  :color="step.done ? 'positive' : 'grey-5'"
                />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ step.title }}</q-item-label>
                <q-item-label caption>{{ step.week }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';

const rawResponse = ref('запрос не выполнен');
const apiUp = ref(false);
const dbUp = ref(false);

const apiStatus = computed(() => (apiUp.value ? 'доступен' : 'недоступен'));
const apiColor = computed(() => (apiUp.value ? 'positive' : 'negative'));
const apiIcon = computed(() => (apiUp.value ? 'check_circle' : 'error'));

const dbStatus = computed(() => (dbUp.value ? 'подключена' : 'нет связи'));
const dbColor = computed(() => (dbUp.value ? 'positive' : 'negative'));
const dbIcon = computed(() => (dbUp.value ? 'check_circle' : 'error'));

const steps = [
  { week: 'Неделя 1', title: 'Схема БД и структура проекта', done: true },
  { week: 'Неделя 2', title: 'CRUD: организации, отделы, должности', done: false },
  { week: 'Неделя 3', title: 'CRUD: сотрудники, файлы, операции, история', done: false },
  { week: 'Недели 4-6', title: 'Отладка, пользователи, аутентификация', done: false },
  { week: 'Недели 7-9', title: 'Docker Compose, документация', done: false },
];

onMounted(async () => {
  try {
    const response = await fetch('/api/health');
    const data = await response.json();

    apiUp.value = true;
    dbUp.value = data.database === 'up';
    rawResponse.value = JSON.stringify(data);
  } catch (error) {
    apiUp.value = false;
    dbUp.value = false;
    rawResponse.value = `ошибка: ${error.message}`;
  }
});
</script>
