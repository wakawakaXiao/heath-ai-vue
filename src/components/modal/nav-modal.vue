<template>
	<section>
		<el-dialog v-model="visible"  width="100%" top="0"  :show-close="false">
			<div class="w-full bg-red-500" style="height: 500px;"></div>

		</el-dialog>
	</section>
</template>

<script setup lang="ts">
	const props = defineProps({
		list: {
			type: Boolean,
			default: false
		}
	})
	const visible = ref(false)
	const isLoading = ref(false)

	const show = () => {
		visible.value = true
	}

	const hide = () => {
		visible.value = false
	}
	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	::v-deep(.el-dialog) {
		background-color: red;
	}

	::v-deep(.el-dialog__title) {
		display: none;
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