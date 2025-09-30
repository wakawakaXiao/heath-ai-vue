<template>
	<img :src="icons[global.$i18n.locale]" :width="60" alt="">
</template>

<script setup lang="ts">
	const global = inject('global') as any

	import ko from '@/assets/images/dashboard/ko.png'
	import en_US from '@/assets/images/dashboard/en_US.png'
	import zh_TW from '@/assets/images/dashboard/zh_TW.png'
	import zh_CN from '@/assets/images/dashboard/zh_CN.png'

	const icons = {
		ko: ko, en_US: en_US, zh_TW: zh_TW, zh_CN: zh_CN
	}

</script>
<style lang="css" scoped>

</style>
