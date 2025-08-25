<!--
 * @Author: yanji
 * @Date: 2025-08-24 18:0:00
 * @LastEditTime: 2025-08-24 18:0:00
 * @LastEditors: yanji
 * @Description:
 * @FilePath: \ai-healthn-vue\src\pages\detail.vue
 *
-->
<template>
	<section style="border-top: 1px solid #999; padding-top: 80px;">
		<div class="content text-white" style=" min-height: 600px;">
			<div style="display: flex; flex-direction: column; flex: 1;">
				<div class="text-center" v-text="detail.title"></div>
				<div class="memo" style="margin-top: 10px;" v-text="detail.content"></div>
			</div>
		</div>

		<div :style="{ height: isMobile ? '560px' : '360px' }">
			<Footer />
		</div>
	</section>
</template>
<script setup lang="ts">
	import { computed, ref, watch, nextTick, onMounted } from 'vue';
	import { getCMSContentsDetail } from "@/api/cms";
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from "vue-i18n";
	const i18nStore = useI18nStore()
	const { t } = useI18n()
	import router from '@/router'
	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			loadData()
		})
	})
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const detail = ref<any>({})
	const loadData = () => {
		getCMSContentsDetail({
			contentId: router.currentRoute.value.query.id
		}).then(res => {
			console.log(res);
			if (res.id) {
				detail.value = res;
			}
		})
	}

	onMounted(() => {
		loadData()
	})
</script>


<style lang="css" scoped>
	@media screen and (max-width:678px) {
		.content {
			padding: 20px !important;
		}
	}

	@media screen and (min-width:679px) {
		.content {
			.memo {
				font-size: 20px;
			}
		}
	}
</style>