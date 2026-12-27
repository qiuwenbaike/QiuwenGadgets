<script setup lang="ts">
import {ref, watch} from 'vue';
import type {PopupImageState} from '../popupState';

const props = defineProps<{
	image: PopupImageState | null;
}>();

const expanded = ref(false);

const toggleSize = (): void => {
	if (!props.image?.togglable) {
		return;
	}
	expanded.value = !expanded.value;
};

watch(
	() => props.image?.url,
	() => {
		expanded.value = false;
	}
);
</script>

<template>
	<span v-if="image" class="popup-image">
		<a v-if="image.href" class="popup-image__link" :href="image.href" :title="image.title">
			<img
				class="popup-image__thumb"
				:src="image.url"
				:width="image.width"
				:style="expanded ? {width: '100%'} : undefined"
				alt=""
			/>
		</a>
		<a v-else class="popup-image__link" href="#" :title="image.title" @click.prevent="toggleSize">
			<img
				class="popup-image__thumb"
				:src="image.url"
				:width="image.width"
				:style="expanded ? {width: '100%'} : undefined"
				alt=""
			/>
		</a>
	</span>
</template>

<style scoped lang="less">
.popup-image {
	float: right;
	margin-top: 0.2em;
	margin-bottom: 0.2em;
	margin-left: 0.5em;
}

.popup-image__link {
	display: inline-block;
	padding: 0;
	line-height: 0;
}

.popup-image__thumb {
	height: auto;
}
</style>
