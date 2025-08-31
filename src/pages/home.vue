<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:54:38
 * @LastEditTime: 2025-08-30 21:00:30
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\pages\home.vue
 *
-->
<template>
	<section style="position: relative;padding-top: 50px;">
	<!-- 	<img v-if="isMobile" class="absolute" src="@/assets/images/bg01.gif" :height="500" alt="" />
		<img v-if="!isMobile" class="absolute" src="@/assets/images/bg001.gif" :height="816" alt="" /> -->
		<div class="relative" >
			<!-- NTF -->
			<div class="NTF-wrapper anchor" style="display: flex; flex-direction: column; justify-content: space-between;"
				:style="{ height: isMobile ? '500px' : ' 816px' }">
				<NTF v-if="show" />

				<div v-if="!isMobile" class="flex justify-center" style="width: 100%; cursor: pointer; height: 40px;">
					<img :src="Icon01" :width="42" :height="42" alt="" @click="scrollToAnchor">
				</div>

				<img src="" alt="" srcset="">
			</div>

			<!-- Body -->
			<div class="Body-wrapper anchor" :style="{ height: isMobile ? '1000px' : '1400px' }">
				<Body />
			</div>
			<!-- More -->
			<div class="More-wrapper">
				<div class="anchor" :style="{ height: isMobile ? '600px' : '700px' }">
					<Ask />
				</div>
				<!-- 数字健康点NTF -->
				<!-- <div class="anchor" :style="{ height: isMobile ? '700px' : '700px' }">
					<Dig-NTF />
				</div> -->
				<div class="anchor ">
					<Vip />
				</div>
				<!-- 关于 -->
				<div >
					<About />
				</div>
				<!-- 线路图 -->
				<div>
					<Timeline />
				</div>
				<!-- 特色 -->
				<div :style="{ height: isMobile ? '1340px' : '1240px' }">
					<Features />
				</div>
				<!-- 说 -->
				<div :style="{ height: isMobile ? '850px' : '850px' }">
					<Say />
				</div>
				<!-- 新闻  :style="{ height: isMobile ? '990px' : '990px' }"-->
				<div >
					<News />
				</div>
				<!-- 合作 -->
				<div a="合作" :style="{ height: isMobile ? '1020px' : '720px' }">
					<Partners />
				</div>
			</div>
		</div>

		<!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
			<Footer />
		</div> -->
	</section>
</template>

<script setup lang="ts">
	import Icon01 from '@/assets/images/icon01.png'
	import { handleInviteLink } from '@/utils/inviteLink.js'
	import { useUserStore } from '@/store/user.js'
	import { getCMSSections } from "@/api/cms";
	import { useI18nStore } from "@/store/i18n";
	// import bg001 from '@/assets/images/bg001.gif'

	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})

	const userStore = useUserStore()


	// 在页面加载时处理邀请链接
	onMounted(() => {
		const inviteCode = handleInviteLink();
		if (inviteCode) {
			console.log('🎯 检测到邀请码:', inviteCode);
			// 将邀请码存储到localStorage，供后续登录时使用
			// 注意：这个邀请码是别人的，不是当前用户的
			localStorage.setItem('invite_code', inviteCode);
		}
	})

	/**
	 * 跳转
	 */
	const scrollToAnchor = () => {
		const main = document.getElementById('main') as Element
		const scrollTop = main.scrollTop

		const anchors = document.querySelectorAll('.anchor');
		for (const anchor of anchors) {
			const rect = anchor.getBoundingClientRect();
			if (rect.top >= 0 && rect.top <= scrollTop+100) {
				if (anchor.nextElementSibling) {
					anchor.nextElementSibling?.scrollIntoView({ behavior: 'smooth' });
				}
				else {
					anchor?.scrollIntoView({ behavior: 'smooth' });
				}
				break
			}
		}
	}

	const show = ref(false)
	// setInterval(() => {
	// 	show.value = false
	// 	nextTick(() => {
	// 		show.value = true
	// 	})
	// }, 100000)


	onMounted(() => {
		nextTick(() => {
			show.value = true
		})
	})
</script>

<style lang="css" scoped>
	.NTF-wrapper {
		background-image: url('@/assets/images/bg001.gif');
		background-size: cover;
		background-repeat: no-repeat;
	}
/* 
	.Body-wrapper {
		background-image: url('@/assets/images/bg02.png');
		background-size: cover;
		background-repeat: no-repeat;
	} */

	.More-wrapper {
		background-image: url('@/assets/images/bg03.png');
		background-size: cover;
		background-repeat: no-repeat;
	}




	::v-deep(.ex-button) {
		background: rgba(40, 86, 250, 1);
		border: none;
		color: #FFF;
	}
</style>