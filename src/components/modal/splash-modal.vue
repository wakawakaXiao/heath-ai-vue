<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-28 01:43:16
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\splash-modal.vue
 * 
-->
<template>
	<section>

		<!-- 弹窗1 -->
		<div :class="['cu-modal', visible[0] ? 'show' : '']" style="width: 100%; margin: 0 auto; z-index: 99999;">
			<div class="splash1">
				<img class="" :src="locale=='en_US'?en_US_1:zh_TW_1" />
				<el-button class="btn" @click="nextStep(1)">{{t('立即领取')}}</el-button>
			</div>
		</div>
		<!-- 弹窗2 -->
		<div :class="['cu-modal', visible[1] ? 'show' : '']" style="width: 100%; margin: 0 auto; z-index: 99999;">
			<div class="splash2">
				<img class="h-full" :src="locale=='en_US'?en_US_2:zh_TW_2" />
				<el-button class="btn" @click="nextStep(2)">{{t('立即领取')}}</el-button>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
	import { useRouter } from 'vue-router'
	// 路由实例
	const router = useRouter()
	import en_US_1 from '@/assets/images/splash/en_US_1.png'
	import en_US_2 from '@/assets/images/splash/en_US_2.png'
	import zh_TW_1 from '@/assets/images/splash/zh_TW_1.png'
	import zh_TW_2 from '@/assets/images/splash/zh_TW_2.png'
	
	import { useI18n } from 'vue-i18n';
	const { t, locale } = useI18n()
	const visible = ref([
		false, false, false,
	])


	const nextStep = (index : number) => {
		for (let i = 0; i < visible.value.length; i++) {
			visible.value[i] = false
		}

		nextTick(() => {
			visible.value[index] = true
		})

		if (index == 2) {
			localStorage.setItem('splashValue', JSON.stringify({
				value: false
			}))
			router.push('/activity')
		}
	}

	const prevStep = (index : number) => {
		for (let i = 0; i < visible.value.length; i++) {
			visible.value[i] = false
		}

		nextTick(() => {
			visible.value[index] = true
		})
	}


	const show = () => {
		const splashStoragee = localStorage.getItem('splashValue')
		if (!splashStoragee) {
			visible.value[0] = true
		}
	}

	const hide = () => {
		for (let i = 0; i < visible.value.length; i++) {
			visible.value[i] = false
		}
	}


	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	.splash1 {
		width: 448px;
		height: 461px;
		position: relative;
		display: inline-block;
		vertical-align: middle;
		border-radius: 10px;
		.btn {
			width: 320px;
			height: 42px;
			background: linear-gradient(141deg, #2E6AFF 0%, #113BFD 100%);
			border-radius: 25px;
			color: #FFFFFF;
			border: none;
			position: absolute;
			z-index: 1;
			left: 50%;
			transform: translateX(-50%);
			bottom: 50px;
		}
	}

	.splash2 {
		width: 533px;
		height: 550px;
		position: relative;
		display: inline-block;
		vertical-align: middle;
		border-radius: 10px;
		.btn {
			width: 320px;
			height: 42px;
			background: linear-gradient(141deg, #2E6AFF 0%, #113BFD 100%);
			border-radius: 25px;
			color: #FFFFFF;
			border: none;
			position: absolute;
			z-index: 1;
			left: 50%;
			transform: translateX(-50%);
			bottom: 20px;
		}
	}

	::v-deep(.el-dialog) {
		background-color: #111120;
		border-radius: 25px;
		padding: 15px 30px 30px 30px;
	}

	::v-deep(.el-dialog__title) {
		font-size: 20px;
	}

	::v-deep(.el-dialog__close) {
		font-size: 24px;
	}

	::v-deep(.el-dialog__title),
	::v-deep(.el-dialog__body) {
		color: #FFF;
	}

	::v-deep(.el-form-item__label),
	::v-deep(.el-input__inner) {
		color: #ABAFBC;
	}

	::v-deep(.el-checkbox__label) {
		color: #ABAFBC;
	}
</style>