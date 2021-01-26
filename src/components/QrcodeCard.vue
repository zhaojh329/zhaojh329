<template>
  <el-card class="qrcard">
    <qrcode-vue :value="value" :size="220" level="H" render-as="svg"/>
  </el-card>
</template>

<script setup>
import QrcodeVue from 'qrcode.vue'

defineProps({
  value: String
})
</script>

<style scoped>
.qrcard {
  width: 260px;
  margin: 0 auto;
}
</style>
