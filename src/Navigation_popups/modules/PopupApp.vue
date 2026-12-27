<script setup lang="ts">
import type {Navpopup} from './navpopup';
import PopupLayout from './components/PopupLayout.vue';
import {watch} from 'vue';
const props = defineProps<{
	popup: Navpopup;
}>();

const onClick = (): void => {
	props.popup.raise();
};

watch(
	() => props.popup.ui,
	() => {
		if (props.popup.isVisible()) {
			props.popup.limitHorizontalPosition();
		}
	},
	{deep: true, flush: 'post'}
);
</script>

<template>
	<div class="popup-content" @click="onClick">
		<PopupLayout :nodes="props.popup.ui.layout" :popup="props.popup" />
	</div>
</template>

<style scoped lang="less">
.popup-content {
	display: inline-block;
	text-align: left;
}
</style>
