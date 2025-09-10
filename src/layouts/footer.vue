<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 16:41:21
 * @LastEditTime: 2025-08-24 14:24:35
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\layouts\footer.vue
 *
-->

<script setup lang="ts">
	import logo from '@/assets/images/logo.png'
	import footer01 from '@/assets/images/footer01.png'
	import footer02 from '@/assets/images/footer02.png'
	import footer03 from '@/assets/images/footer03.png'
	import footer04 from '@/assets/images/footer04.png'
	import footer05 from '@/assets/images/footer05.png'
	import tme from '@/assets/images/tme.png'
	import { computed } from 'vue'
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from "vue-i18n";
	import { getCMSContents, getCMSSections } from "@/api/cms";
	import router from '@/router';

	const i18nStore = useI18nStore()
	const contents = ref<any>([])
	const datas = ref<any>([])
	const { t } = useI18n()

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

	// 挂载时加载数据
	onMounted(() => {
		loadData()
	})

	/**
	 * 加载数据
	 */
	const loadData = async () => {
		const pres = await getCMSSections({ code: 'footer', pageId: 1 });
		const subRes = await getCMSSections({ parentId: pres.rows[0].id });
		const subs = subRes.rows;
		// 排序
		subs.sort((a : any, b : any) => {
			return a.sortOrder - b.sortOrder;
		})
		let vs : any = []
		for (let i = 0; i < subs.length; i++) {
			const element = subs[i];
			const res = await getCMSContents({ sectionId: element.id });
			let contents = res.rows;
			// 排序
			contents.sort((a : any, b : any) => {
				return a.sortOrder - b.sortOrder;
			})
			vs.push({
				title: element.title,
				summary: element.description || element.code,
				contents: res.rows
			})
		}
		datas.value = vs
	}

	const handleClickLink = (e) => {
		if (e.summary) {
			if (e.summary.indexOf('http:') !== -1 || e.summary.indexOf('https:') !== -1) {
				window.open(e.summary, '_blank')
			} else {
				router.push({
					path: e.summary,
				})
			}

		} else if (e.linkTo) {
			window.open(e.linkTo, '_blank')
		} else if (e.content) {
			router.push({
				path: '/detail',
				query: {
					id: e.id
				}

			})
		}
	}
</script>


<template>

	<section style="border-top: 1px solid #999; padding-top: 50px;">

		<div v-if="isMobile" class=""
			style="width: 90%; margin: 0 auto; padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%;">
			<div style="display: flex; flex-direction: column; flex: 1;">

				<div style=" display: flex; align-items: center; color: #FFF; margin-bottom: 60px;">
					<div style="display: flex; margin-right: 40px;">
						<img :src="logo" :height="48" alt="">
						<!-- <div style="margin-left: 4px; font-size: 28px;">HEALTH N</div> -->
					</div>

					<div class="flex-wrap" style="display: flex; font-size: 24px;">
						<div>{{ t('智能') }}</div>
						<div style="color: rgba(40, 86, 250, 1);">{{t('AI咨询')}}}</div>，
						<div>{{t('健康咨询触手可及')}}。</div>
					</div>
				</div>


				<div style="flex: 1; display: flex; flex-wrap: wrap; text-align: justify;">
					<div style="width: 33.33%;" v-for="(item, index) in datas" :key="index">
						<div class="label" style="font-size: 20px;" v-if="item.summary" @click="handleClickLink(item)">
							{{ item.title }}
						</div>
						<div class="label" style="font-size: 20px;" v-else>{{ item.title }}</div>


						<div class="link pointer" style="font-size: 18px; line-height: 36px;"
							v-for="(sub, subIndex) in item.contents" :key="subIndex">
							<a v-if="sub.summary&&(sub.summary.indexOf('http:') !== -1 || sub.summary.indexOf('https:') !== -1)"
								:href="sub.summary" rel="nofollow" target="_blank"> {{sub.title}}5</a>
							<span v-else @click="handleClickLink(sub)">{{sub.title}}</span>
						</div>
					</div>
				</div>

			</div>


			<div
				style="border-top: 1px solid rgba(40, 86, 250, 0.2);margin: 20px;height: 80px; display: flex; justify-content: space-between; align-items: center; font-size: 14px;">
				<div>
					©2025 HEALTH N. All rights reserved.
				</div>
				<div>

					<a style="margin-right: 10px;" target="_blank"
						href="https://www.youtube.com/channel/UCm9cqlrPH0xoJxU7pwQarfg">
						<img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://t.me/HealthN_Group">
						<img :src="tme" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://www.tiktok.com/@health.n_ai">
						<img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://x.com/HealthN_ai">
						<img :src="footer01" :width="24" alt="">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://medium.com/@HealthN_AI">
						<img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<!-- <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
			        <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
			        <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
			        <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
			        <img :src="footer05" :width="24" alt="" style="margin-right: 10px;"> -->
				</div>
			</div>

		</div>



		<div v-else class="content"
			style="padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%; ">

			<div style="display: flex; flex: 1;">
				<div style="flex: 1; color: #FFF;">

					<div style="display: flex; align-items: center; margin-bottom: 40px;">
						<img :src="logo" alt="">
						<!-- <div style="margin-left: 4px;">HEALTH N</div> -->
					</div>

					<div class="flex-wrap" style="display: flex; font-size: 18px;">
						<div>{{t('智能')}}</div>
						<div style="color: rgba(40, 86, 250, 1);margin-left: 10px;">{{t('AI咨询')}}</div>，
						<div>{{t('健康咨询触手可及')}}。</div>
					</div>
				</div>


				<div style="flex: 2; display: flex; justify-content: space-around; text-align: justify;">
					<div v-for="(item, index) in datas" :key="index">
						<div class="label pointer" v-if="item.summary" @click="handleClickLink(item)">
							{{ item.title }}
						</div>
						<div class="label" v-else>{{ item.title }}</div>
						<div class="link pointer " v-for="(sub, subIndex) in item.contents" :key="subIndex">
							<a v-if="sub.summary&&(sub.summary.indexOf('http:') !== -1 || sub.summary.indexOf('https:') !== -1)"
								:href="sub.summary" rel="nofollow" target="_blank"> {{sub.title}}5</a>
							<span v-else @click="handleClickLink(sub)">{{sub.title}}</span>
						</div>
					</div>
				</div>

			</div>


			<div
				style="border-top: 1px solid rgba(40, 86, 250, 0.2);margin: 20px;height: 80px; display: flex; justify-content: space-between; align-items: center; font-size: 14px;">
				<div>
					©2025 HEALTH N. All rights reserved.
				</div>
				<div>

					<a style="margin-right: 10px;" target="_blank"
						href="https://www.youtube.com/channel/UCm9cqlrPH0xoJxU7pwQarfg">5
						<img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://t.me/HealthN_Group">
						<img :src="tme" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://www.tiktok.com/@health.n_ai">
						<img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://x.com/HealthN_ai">
						<img :src="footer01" :width="24" alt="">
					</a>
					<a style="margin-right: 10px;" target="_blank" href="https://medium.com/@HealthN_AI">
						<img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
					</a>
					<!-- <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer05" :width="24" alt="" style="margin-right: 10px;"> -->
				</div>
			</div>
		</div>
	</section>
</template>


<style scoped>
	.label {
		font-size: 18px;
		color: #FFF;
		margin-bottom: 30px;
		font-weight: bold;
	}

	.link {
		font-size: 14px;
		line-height: 28px;
		color: rgba(152, 154, 169, 1);
		cursor: pointer;
	}

	.link:hover {
		color: rgba(40, 86, 250, 1);
	}
</style>
<!-- color: rgba(152, 154, 169, 1) -->