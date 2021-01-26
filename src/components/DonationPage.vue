<template>
  <el-container class="container">
    <el-header height="auto" class="header">
      <h1>{{ $t('donation.title') }}</h1>
      <p>{{ $t('donation.description') }}</p>
    </el-header>

    <el-main>
      <el-card>
        <el-tabs v-model="activeDonationTab" @tab-change="copied = false">
          <el-tab-pane :label="$t('donation.wechat')" name="wechat">
            <qrcode-card value="wxp://f2f0ICitqMldVkn0oBruRNX_pCFzrPIbdkwcbzx71NPCVsngKX91THivcsNAmZxNQU4s"/>
          </el-tab-pane>
          <el-tab-pane :label="$t('donation.alipay')" name="alipay">
            <qrcode-card value="https://qr.alipay.com/fkx1671183kh7noakuuqb51"/>
          </el-tab-pane>
          <el-tab-pane :label="$t('donation.paypal')" name="paypal">
            <qrcode-card value="https://paypal.me/zjh329"/>
            <div style="margin: 0 auto;width: 260px;">
              <el-link type="primary" href="https://paypal.me/zjh329">https://paypal.me/zjh329</el-link>
            </div>
          </el-tab-pane>
          <el-tab-pane :label="$t('donation.crypto')" name="crypto">
            <el-tabs v-model="activeCurrencyTab" @tab-change="copied = false">
              <el-tab-pane v-for="(c, key) in currencies" :key="key" :label="$t(`donation.${key}`)" :name="key">
                <qrcode-card :value="c.address"/>
                <div class="wallet-address">
                  <el-input :value="c.address" readonly>
                    <template #append>
                      <el-button :icon="copied ? Check : DocumentCopy" @click="copyAddress(c.address)" />
                    </template>
                  </el-input>
                  <el-text type="warning">{{ $t(`warn.${key}`) }}</el-text>
                </div>
              </el-tab-pane>
            </el-tabs>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </el-main>

    <el-footer height="auto" class="footer">
      <el-divider/>
      <el-space>
        <div>
          <el-text>{{ $t('donation.contact') }} </el-text>
          <el-link href="mailto:zhaojh329@gmail.com">{{ '<zhaojh329@gmail.com>' }}</el-link>
        </div>
      </el-space>
    </el-footer>
  </el-container>
</template>

<script setup>
import { DocumentCopy, Check } from '@element-plus/icons-vue'
import QrcodeCard from './QrcodeCard.vue'
import useClipboard from 'vue-clipboard3'
import { ref } from 'vue'

const { toClipboard } = useClipboard()

const activeDonationTab = ref('wechat')
const activeCurrencyTab = ref('btc')

const currencies = {
  btc: {
    address: 'bc1p2kxxj07kmu8u2wjmrsjpcphpz45mtxg024m6u42nk5lyzc5rgxmqztenej'
  },
  eth: {
    address: '0x76aD2bd4C018331549d8851b8C4AfDB6569D0e48'
  },
  bnb: {
    address: '0x76aD2bd4C018331549d8851b8C4AfDB6569D0e48'
  },
  doge: {
    address: '0x76aD2bd4C018331549d8851b8C4AfDB6569D0e48'
  },
  usdt: {
    address: '0x76aD2bd4C018331549d8851b8C4AfDB6569D0e48'
  }
}
const copied = ref(false)

const copyAddress = (address) => {
  toClipboard(address)
  copied.value = true
}
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 0 auto;
}

.header {
  text-align: center;
  margin-bottom: 30px;
  padding: 30px 0;
  position: relative;
}

.header h1 {
  font-size: 2.5rem;
  color: #409eff;
  margin-bottom: 15px;
  font-weight: 700;
}

.header p {
  font-size: 1.1rem;
  color: #606266;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.wallet-address {
  margin: 0 auto;
  width: 260px;
  margin-top: 10px;
}

.footer {
  text-align: center;
}
</style>
