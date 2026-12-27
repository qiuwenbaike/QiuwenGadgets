<script setup lang="ts">
import {CdxButton, CdxIcon} from '@wikimedia/codex';
import {computed, onBeforeUnmount, onMounted, ref} from 'vue';
import type {NavMenuNode} from '../popupState';
import PopupLink from './PopupLink.vue';
import {cdxIconDownTriangle} from '../icons';

const props = defineProps<{
	menu: NavMenuNode;
}>();

const open = ref(false);
const root = ref<HTMLElement | null>(null);
const downIcon = {path: cdxIconDownTriangle};

const setOpen = (value: boolean): void => {
	open.value = value;
};

const toggle = (): void => {
	open.value = !open.value;
};

const closeOnOutsideClick = (event: MouseEvent): void => {
	const rootElement = root.value;
	if (!rootElement || !(event.target instanceof Node)) {
		return;
	}
	if (!rootElement.contains(event.target)) {
		open.value = false;
	}
};

const onKeydown = (event: KeyboardEvent): void => {
	if (event.key === 'Escape') {
		open.value = false;
	}
};

const triggerLabel = computed(() => {
	return props.menu.title ?? '';
});

onMounted(() => {
	document.addEventListener('click', closeOnOutsideClick);
});

onBeforeUnmount(() => {
	document.removeEventListener('click', closeOnOutsideClick);
});
</script>

<template>
	<span
		ref="root"
		class="popup-menu-wrapper"
		@mouseenter="setOpen(true)"
		@mouseleave="setOpen(false)"
		@keydown="onKeydown"
	>
		<CdxButton
			class="popup-menu-trigger"
			weight="quiet"
			size="small"
			:aria-expanded="open"
			aria-haspopup="true"
			@click.stop="toggle"
		>
			<span>{{ triggerLabel }}</span>
			<CdxIcon :icon="downIcon" size="x-small" />
		</CdxButton>
		<ul v-show="open" class="popup-menu" role="menu">
			<template v-for="(item, index) in menu.items" :key="index">
				<li v-if="item.type === 'hr'" class="popup-menu__divider" role="separator"></li>
				<li v-else class="popup-menu__row" :class="{'popup-menu__row--inline': item.inline}" role="none">
					<template v-for="(node, nodeIndex) in item.nodes" :key="nodeIndex">
						<template v-if="node.type === 'link'">
							<b v-if="node.bold"><PopupLink :link="node.link" /></b>
							<PopupLink v-else :link="node.link" />
						</template>
						<b v-else-if="node.type === 'text' && node.bold">{{ node.text }}</b>
						<span v-else-if="node.type === 'text'">{{ node.text }}</span>
						<br v-else-if="node.type === 'break'" />
					</template>
				</li>
			</template>
		</ul>
	</span>
</template>

<style scoped lang="less">
@import (reference) '../../../variables.less';

.popup-menu-wrapper {
	position: relative;
	display: inline-block;
}

.popup-menu-trigger {
	min-width: 0;
	min-height: 0;
	padding: 0 0.25em;
	font-weight: bold;
}

.popup-menu {
	position: absolute;
	z-index: 2;
	top: 100%;
	left: 0;
	width: max-content;
	min-width: 10em;
	max-width: 20em;
	padding: 0.25em 0;
	border: 1px solid @const-color-gray--darker;
	margin: 0;
	background: @const-color-white;
	box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
	line-height: 1.4;
	list-style: none;
}

.popup-menu__row {
	padding: 0.2em 0.6em;
	color: @const-color-secondary;
	white-space: normal;

	&--inline {
		white-space: nowrap;
	}

	:deep(.popup-link) {
		color: @const-color-secondary;
	}

	&:hover {
		background: @const-color-gray;
	}
}

.popup-menu__divider {
	height: 1px;
	margin: 0.25em 0;
	background: @const-color-gray--darker;
}
</style>
