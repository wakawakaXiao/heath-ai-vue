<template>
	<section style="border-top: 1px solid #999; padding-top: 80px;">
		<div class="content" :style="{width:isMobile?'90%':''}">
			<div class="text-white" style="font-size: 70px;margin-bottom: 20px;">{{t('消息')}}</div>
			<div class="" style="border-radius: 15px; border: 1px solid #555;min-height: 500px;">
				<div class="flex align-center" style="height: 60px;background: rgba(33, 75, 212, 0.2);">
					<div class="tab" :class="[item.code===messageType?'active':'']" v-for="item in TabList"
						:key="item.code" @click="handleChangeTab(item.code)">{{t(item.name)}}</div>
				</div>
				<div class="center">
					<div class="item" v-for="item in notifications" :key="item.id">
						<div>
							<span class="ttitle">「{{item.title}}」</span>
							<span>{{dayjs(item.sendTime).format('YYYY/MM/DD HH:mm:ss')}}</span>
						</div>
						<div class="memo word-break">{{item.content}}</div>
					</div>
				</div>
				<div class="flex-row align-center justify-center"  style="padding: 20px 10px;" v-if="pageData.total">
					<!-- hide-on-single-page -->
					<div class="text-white" style="font-size: 14px; margin-right: 30px;">{{ t('共') }} {{ pageData.total }} {{ t('条数据') }} </div>
					<el-pagination  background
						layout=" prev, pager, next,sizes," :total="pageData.total" :current-page="pageData.pageNum"
						:page-size="pageData.pageSize" :page-sizes="[10, 20, 50]" @current-change="handlePageChange"
						@size-change="handleSizeChange" :disabled="pageData.loading" />
				</div>
			</div>
		</div>
	</section>
</template>
<script setup lang="ts">
	import dayjs from 'dayjs';
	import { computed, ref, watch, nextTick, onMounted } from 'vue';
	import { ElMessage, ElMessageBox } from 'element-plus';
	import { queryUserNotificationList } from '../api/notification.js';
	import { useUserStore } from '../store/user.js';
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from "vue-i18n";
	const i18nStore = useI18nStore()
	const { t } = useI18n()
	const userStore = useUserStore()
	import router from '@/router'
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const TabList = ref([{
		name: '全部',
		code: ''
	}, {
		name: '系统',
		code: 'sy'
	}, {
		name: '购买',
		code: 'PAYMENT_TRANSACTION'
	}, {
		name: '提醒',
		code: 'tip'
	}])
	const notifications = ref<Array<{
		title ?: string;
		createTime ?: string;
		content ?: string;
		[key : string] : any;
	}>>([]);

	const messageType = ref('')
	const pageData = reactive({
		pageNum: 1,
		pageSize: 10,
		total: 0,
		loading: false,
		orderByColumn: 'createTime',
		isAsc: 'desc'
	})
	const handleChangeTab = (code) => {
		messageType.value = code;
		pageData.pageNum = 1;

		fetchNotifications();
	}
	// 处理分页变化
	const handlePageChange = (page : number) : void => {
		pageData.pageNum = page
		fetchNotifications()
	}

	// 处理每页大小变化
	const handleSizeChange = (size : number) : void => {
		pageData.pageSize = size
		pageData.pageNum = 1 // 重置到第一页
		fetchNotifications()
	}

	// 获取通知消息列表
	const fetchNotifications = async () => {
		try {
			if (!userStore.isLoggedIn) {
				ElMessage.warning(t('请先登录后再查看通知消息'));
				return;
			}
			const queryDto = {
				userId: userStore.userId,
				lang:i18nStore.locale,
				...pageData
			};
			const queryDto1 = {
				userId: userStore.userId,
				lang:i18nStore.locale,
				...pageData,
				messageType:messageType.value
			};
			console.log(messageType.value);
			const response = await queryUserNotificationList(messageType.value==''?queryDto:queryDto1);
			 pageData.total = response.total || 0
			if (response && response.rows) {
				notifications.value = response.rows;
			} else {
				notifications.value = [];
			}
		} catch (error) {
			ElMessage.error(t('获取通知消息失败，请稍后重试'));
			notifications.value = [];
		}
	};
	const loadData = () => {
		fetchNotifications();
	}

	onMounted(() => {
		loadData()
	})
</script>


<style lang="css" scoped>
	.tab {
		font-size: 20px;
		color: white;
		margin: auto 20px;
		padding-bottom: 6px;
		border-bottom: 2px solid transparent;
		cursor: pointer;
	}

	.active {
		border-bottom: 2px solid #0064FF;
	}

	.center {
		margin: 0 20px;

		.item {
			color: white;
			font-size: 16px;
			border-bottom: 2px solid #284B90;
			padding: 20px 0;
		}

		.item:hover {
			color: #60BEFF;
			cursor: pointer;
		}
	}
</style>