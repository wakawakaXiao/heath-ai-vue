<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:27:32
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\dashboard\calendar.vue
 *
-->
<template>
	<div>
		<div v-if="isMobile"
			style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; margin: 10px auto">
			<div class="flex justify-between align-center text-white"
				style="font-size: 28px; font-weight: bold; line-height: 56px;margin-bottom: 10px;">
				<div>{{ t('会员健康日历') }}</div>
				<div>
					<el-button round class="ex-button" style=" height: 40px; font-size: 20px;"
						@click="openVipModal">{{ t('开通会员') }}</el-button>
				</div>
			</div>

			<div class="ctx flex flex-direction align-center" style="height: auto; background-color: #111120; border-radius: 15px; padding: 40px 50px; box-sizing: border-box;
                border: 1px solid #555; width: 100%;">

				<div style="flex: 1; display: flex; width: 100%;">
					<VCalendar isDark transparent expanded borderless :attributes="attrs" style="flex: 1;" />
				</div>

			</div>
			<div class="ctx flex flex-direction"
				style="margin-top: 20px;  border-radius: 15px; padding: 40px 0px; box-sizing: border-box;               ">
				<div>
					<div class="flex align-center" style="margin-bottom: 20px;">
						<img src="@/assets/images/dashboard/img11.png" :width="30" alt="" style="margin-right: 4px;">
						<div class="text-white" style="font-size: 24px;">{{ t('AI健康建议') }}</div>
					</div>
					<div
						style="font-size: 14px; color: #999; background-color: rgba(255, 255, 255, 0.1); padding: 10px 15px; border-radius: 8px; margin-bottom: 20px;">
						{{ t('定时推送当天身体保养方式及膳食') }}
					</div>

					<div
						style="font-size: 16px; color: #999; text-align: justify;line-height: 32px;padding-right: 20px;"  v-html="buildMarkdownCode(calenderInfo.content)">
					</div>
					<!-- 						{{calenderInfo.content}}						{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }}
					{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }}
					{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }} -->
				</div>
			</div>
		</div>


		<div v-else style="width: 100%; display: flex; flex-direction: column; margin-top:10px">
			<div class="flex justify-between align-center text-white "
				style="font-size: 20px; font-weight: bold; line-height: 56px;">
				<div>{{ t('会员健康日历') }}</div>
				<div>
					<el-button round class="ex-button" @click="openVipModal">{{ t('开通会员') }}</el-button>
				</div>
			</div>

			<div class="ctx flex align-center"
				style="height: 320px;  border-radius: 15px; padding: 40px 50px; box-sizing: border-box;">

				<div class=" text-white" style="flex: 1; display: flex;">
					<VCalendar isDark transparent borderless :attributes="attrs" style="flex: 1;" />
				</div>

				<div class="flex flex-direction" style="flex: 2; height: 100%; ">
					<div style="padding-left: 70px;">
						<div class="flex align-center  text-white" style="margin-bottom: 20px;">
							<img src="@/assets/images/dashboard/img11.png" :width="30" alt=""
								style="margin-right: 4px;">
							<div style="font-size: 20px;">{{ t('AI健康建议') }}</div>
							<div
								style="font-size: 14px; color: #999; background-color: rgba(255, 255, 255, 0.1); padding: 5px 15px; border-radius: 8px; margin-left: 20px;">
								{{ t('定时推送当天身体保养方式及膳食') }}
							</div>
						</div>
						<div class="overflow-auto flex-1"
							style="max-height: 200px;font-size: 16px; color: #999; text-align: justify;line-height: 32px;" v-html="buildMarkdownCode(calenderInfo.content)">
						</div>
						<!-- 
							{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }}
							{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }}
							{{ t('补充钙和维生素D（如牛奶、豆制品、鱼类），适量晒太阳，进行负重运动（如步行、跳绳），避免吸烟和过量饮酒。') }}
						</div> -->
					</div>
				</div>
			</div>
		</div>


		<!-- 开通vip -->
		<Vip-modal ref="VipModalRef" />
	</div>
</template>

<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { useI18n } from 'vue-i18n'
	import { getRecommendInfo } from '@/api/user.js';
	import { useUserStore } from '@/store/user.js';
	
	import { useI18nStore } from "@/store/i18n";
	const i18nStore = useI18nStore()
	const userStore = useUserStore()
	import { Marked } from 'marked';
	import { markedHighlight } from "marked-highlight"
	import hljs from 'highlight.js'
	const marked = new Marked(
		markedHighlight({
			langPrefix: 'hljs language-',
			highlight(code, lang) {
				const language = hljs.getLanguage(lang) ? lang : 'shell'
				return hljs.highlight(code, { language }).value
			}
		})
	)
	const buildMarkdownCode = (code : string) => {
		// console.log('markdown code:', code)
		return marked.parse(code);
	}

	const { t } = useI18n()

	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})


	const attrs = ref([
		{
			key: 'test',
			highlight: true,
			dates: new Date(),
		}
	]);

	// console.log(a, '2323')

	const calendarValue = ref()
	const tableData = [
		{
			a: '2025-12-12',
			b: t('这里有点不舒服'),
		},
	]

	for (let i = 0; i < 10; i++) {
		tableData.push(tableData[i])
	}

	const VipModalRef = ref()
	const openVipModal = () => {
		VipModalRef.value.show()
	}
	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			searchInfo()
		})
	})
	onMounted(() => {
		searchInfo()
	})
	const calenderInfo = ref({
		content: ''
	})
	const searchInfo = async () => {
		const res = await getRecommendInfo(userStore.userId)
		if (res.length) {
			// console.log(": " + JSON.stringify(res[0]));
			calenderInfo.value = res[0]
		}
	}
</script>

<style lang="css" scoped>
	.ctx {
		background-image: url('@/assets/images/dashboard/bg001.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	}

	::v-deep(.ex-button) {
		background: rgba(40, 86, 250, 1);
		border: none;
		color: #FFF;
	}


	::v-deep(.vc-header) {
		display: none !important;
	}

	::v-deep(.vc-weekday) {
		font-size: 20px;
		margin-bottom: 20px;
	}

	::v-deep(.vc-day-content) {
		font-size: 18px;
	}
</style>