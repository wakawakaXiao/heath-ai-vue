<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:51:37
 * @LastEditTime: 2025-08-03 20:59:35
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\chinese-medicine\body-Encyc.vue
 *
-->
<template>

	<section>
		<div v-if="isMobile" class=" text-white" style="width: 90%; margin: 0 auto;">

			<!-- 特色功能 -->
			<div style="margin-bottom: 60px;">
				<div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

				<el-row :gutter="20">
					<el-col v-for="(item,index) in features" :span="24" style="margin-bottom: 20px;">
						<div
							style="display: flex; height: 210px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

							<div style="height: 100%; width: 210px;">
								<img :src="item.imageUrl || img02" alt=""
									style="width: 100%; height: 100%; border-radius: 15px;">
							</div>

							<div style="width: 30px;"></div>

							<div style="flex: 1; display: flex; flex-direction: column;">
								<div style="font-size: 24px; flex: 1; ">{{ item.title }}</div>

								<div style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px; "
									v-html="item.content">
								</div>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>



			<!-- 人体九大系统 -->
			<div style="width: 100%; display: flex; flex-direction: column;">
				<div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>
				<el-row>
					<el-col v-for="(item,index) in bodySystems" :key="index" :span="24" style="margin-bottom: 20px;">
						<div
							style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

							<div class="flex align-center justify-between" style="margin-bottom: 30px;">
								<div style="flex: 1;">
									<div
										style="width: 104px; height: 104px; border-radius: 15px; background-color: #0b0b0b; overflow: hidden;">
										<img :src="item.imageUrl || img02" width="100%" height="100%" alt="">
									</div>
								</div>

								<div style="flex: 1; display: flex; justify-content: center;">
									<el-button
										style="width: 120px; height: 48px; font-size: 20px; color: #FFF; border-radius: 50px; background-color: #171923; border: 1px solid rgba(255, 255, 255, 0.1);">
										{{ item.title }}</el-button>
								</div>


								<div style="flex: 1; display: flex; justify-content: center;">
									<span style="font-size: 20px;">{{ item.slug || 0}}{{ t('个') }}</span>
								</div>

							</div>

							<div style="height: 100%; display: flex; flex-direction: column;">
								<div style="flex: 1; font-size: 24px; margin-bottom: 15px;">{{ item.summary }}</div>

								<div style="font-size: 16px; color: #989AA9; line-height: 32px;" v-html="item.content">
								</div>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>
		</div>

		<div v-else class="content text-white">

			<!-- 特色功能 -->
			<div style="margin-bottom: 60px;">
				<div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

				<el-row :gutter="20">
					<el-col v-for="(item,index) in features" :key="index" :span="12" style="margin-bottom: 20px;">
						<div
							style="display: flex; height: 270px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

							<div style="height: 100%; width: 210px;">
								<img :src="item.imageUrl || img02" alt=""
									style="width: 100%; height: 100%; border-radius: 15px;">
							</div>

							<div style="width: 30px;"></div>

							<div style="flex: 1; display: flex; flex-direction: column;">
								<div style="font-size: 24px; ">{{ item.title }}</div>

								<div class="overflow-auto flex-1"
									style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 1.4;margin-top: 10px; "
									v-html="item.content">
								</div>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>

			<!-- 人体九大系统 -->
			<div style="width: 100%; display: flex; flex-direction: column;">

				<div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>
				<el-row>
					<el-col v-for="(item,index) in bodySystems" :key="index" :span="24"
						style="height: 230px; margin-bottom: 20px;">
						<div
							style="height: 100%; display: flex; align-items: center; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

							<div
								style="width: 104px; height: 104px; border-radius: 15px; background-color: #0b0b0b; overflow: hidden;">
								<img :src="item.imageUrl || img02" width="100%" height="100%" alt="">
							</div>

							<div style="flex: 1; display: flex; justify-content: center;">
								<el-button
									style=" height: 48px; font-size: 20px; color: #FFF; border-radius: 50px; background-color: #171923; border: 1px solid rgba(255, 255, 255, 0.1);">
									{{ item.title }}</el-button>
							</div>


							<div style="flex: 1; display: flex; justify-content: center;">
								<span style="font-size: 20px;">{{ item.slug }}</span>
							</div>

							<div style="width: 690px; height: 100%; display: flex; flex-direction: column;">
								<div style="flex: 1; font-size: 20px;">{{ item.summary }}</div>

								<div class="overflow-auto" style="font-size: 16px; color: #989AA9; line-height: 1.4;"
									v-html="item.content">
								</div>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>
		</div>

	</section>
</template>
<script setup lang="ts">
	import { getCMSContents, getCMSSections } from "@/api/cms";
	import img02 from '@/assets/images/tcm/img02.png'
	import { useI18nStore } from "@/store/i18n";
	import { watch, computed, ref, nextTick, onMounted } from "vue";
	import { useI18n } from 'vue-i18n';
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})

	const i18nStore = useI18nStore()
	const { t } = useI18n()

	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			loadData()
		})
	})
	const section1 = ref<any>({})
	const section2 = ref<any>({})
	const features = ref<any>([])
	const bodySystems = ref<any>([])

	onMounted(() => {
		loadData()
	})

	const loadData = () => {
		getCMSSections({
			code: 'cm-feature',
			pageId: 2
		}).then(res => {
			if (res.rows && res.rows.length > 0) {
				section1.value = res.rows[0]
				loadContent(0, res.rows[0].id)
			}

		})
		getCMSSections({
			code: 'body-system',
			pageId: 2
		}).then(res => {
			if (res.rows && res.rows.length > 0) {
				section2.value = res.rows[0]
				loadContent(1, res.rows[0].id)
			}
		})
	}
	const loadContent = (index : number, id : number) => {
		getCMSContents({
			sectionId: id
		}).then(res => {
			console.log(res)
			if (res.rows) {
				if (index === 0) {
					features.value = res.rows
				} else {
					bodySystems.value = res.rows
				}
			}
		})
	}
</script>

<style lang="css" scoped>
	img {
		object-fit: cover;
	}
</style>