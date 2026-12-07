<template>
  <q-layout view="hHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Меню" @click="drawer = !drawer" />
        <q-toolbar-title>HR Ext</q-toolbar-title>
        <div class="text-caption">Учёт сотрудников</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered :width="260">
      <q-list padding>
        <q-item-label header>Разделы</q-item-label>

        <q-item
          v-for="section in sections"
          :key="section.label"
          clickable
          :disable="section.soon"
        >
          <q-item-section avatar>
            <q-icon :name="section.icon" />
          </q-item-section>
          <q-item-section>{{ section.label }}</q-item-section>
          <q-item-section v-if="section.soon" side>
            <q-badge color="grey-6" label="soon" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';

const drawer = ref(false);

// Пункты меню соответствуют сущностям ТЗ. Разделы закрыты до тех недель,
// на которых по плану реализуется их CRUD (см. README).
const sections = [
  { label: 'Организации', icon: 'business', soon: true },
  { label: 'Отделы', icon: 'account_tree', soon: true },
  { label: 'Должности', icon: 'badge', soon: true },
  { label: 'Сотрудники', icon: 'people', soon: true },
  { label: 'Кадровые операции', icon: 'work_history', soon: true },
  { label: 'История изменений', icon: 'history', soon: true },
  { label: 'Пользователи', icon: 'admin_panel_settings', soon: true },
];
</script>
