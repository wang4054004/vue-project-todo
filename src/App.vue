<script setup lang="ts"></script>

<template>
  <main>
    <div class="box">
      <router-view></router-view>
    </div>
  </main>
</template>

<style scoped>
.box {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}
</style>
