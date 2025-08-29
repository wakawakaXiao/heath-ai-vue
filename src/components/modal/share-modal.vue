<template>
	<section>
		<el-dialog modal-class="shareDialog" :width="480" top="30vh" v-model="visible" :show-close="false"
			:before-close="hide">
			<div class="share-box" style="position: relative;">
				<div class="flex justify-center text-white" style="font-size: 28px;position: absolute;top: 50px;">
					{{t('海报分享')}}</div>
				<div class="qrcode-container" ref="shareModal">
					<canvas ref="qrcodeCanvas" style="border-radius:10px;" class="canvas"></canvas>
				</div>
				<div class="share-btn" @click="handleDownload">{{t('下载')}}</div>
			</div>
		</el-dialog>
	</section>
</template>

<script setup>
	import {
		useI18n
	} from "vue-i18n";
	const {
		t
	} = useI18n()
	import QRCode from 'qrcode'
	import html2canvas from 'html2canvas';
	import { ElMessage ,ElLoading} from "element-plus";
	import {
		ref,
		nextTick
	} from 'vue';

	import {
		useUserStore
	} from "@/store/user";
	const userStore = useUserStore()
	const visible = ref(false)
	const shareModal = ref(null)
	const qrcodeCanvas = ref(null)
	const generateQR = async () => {
		try {
			await nextTick()
			const img = await QRCode.toCanvas(qrcodeCanvas.value, userStore.myInviteLink, {
				width: 280,
				margin: 2,
				color: {
					dark: '#000',
					light: '#fff',
				}
			})
		} catch (err) {
			console.error('二维码生成失败:', err)
		}

	}
	const handleDownload = () => {
		// 下载
		html2canvas(shareModal.value).then((canvas) => {
			const link = document.createElement('a');
			link.href = canvas.toDataURL('image/png'); // 将canvas转换为PNG格式的图片
			link.download = 'qrcode.png'; // 设置下载文件名
			link.click(); // 自动点击链接以触发下载
		});
	}
	const show = () => {
		if (!userStore.myInviteLink) return  ElMessage.error(t('获取邀请链接失败'))
		visible.value = true
		setTimeout(() => {
			generateQR()
		}, 100)
	}

	const hide = () => {
		visible.value = false
	}


	defineExpose({
		show,
		hide
	})
</script>


<style lang="css" scoped>
	::v-deep(.shareDialog) {

		.el-dialog__title,
		.el-dialog__header {
			display: none !important;
		}

		.el-dialog__body {
			height: 484px;
		}

		.share-box {
			width: 415px;
			height: 484px;
			position: relative;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		.qrcode-container {
			background-image: url('src/assets/images/activity/bg-share.png');
			height: 100%;
			width: 100%;
			background-size: contain;
			background-repeat: no-repeat;
			background-color: transparent;
			padding: 30px;
			box-sizing: border-box;
			text-align: center;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}

		.share-btn {
			display: flex;
			align-items: center;
			justify-content: center;
			position: absolute;
			bottom: 35px;
			font-size: 16px;
			font-weight: 600;
			color: white;
			width: 300px;
			height: 45px;
			border-radius: 100px;
			background-color: #36a1ff;
			cursor: pointer;
		}
	}
</style>