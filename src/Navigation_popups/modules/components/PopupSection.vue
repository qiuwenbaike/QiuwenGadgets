<script setup lang="ts">
import {CdxButton} from '@wikimedia/codex';
import type {Navpopup} from '../navpopup';
import PopupHtml from './PopupHtml.vue';
import PopupImage from './PopupImage.vue';
import PopupLink from './PopupLink.vue';
import type {PopupLinkModel} from '../popupState';
import PopupNav from './PopupNav.vue';
import PopupPreview from './PopupPreview.vue';
import {computed} from 'vue';
import {getValueOf} from '../options';

const props = defineProps<{
	name: string;
	popup: Navpopup;
}>();

const sectionId = computed(() => {
	return `${props.name}${props.popup.idNumber ?? ''}`;
});

const sectionClasses = computed(() => {
	const classes = [props.name];
	if (props.name === 'popupSecondPreview') {
		classes.push('popupPreview');
	}
	if (props.name === getValueOf('popupDragHandle')) {
		classes.push('popupDragHandle');
	}
	return classes;
});

const triggerPreviewButton = (): void => {
	props.popup.ui.previewButton?.action();
};

const triggerPreviewMore = (): void => {
	props.popup.ui.previewMore?.action();
};

const triggerTool = (tool: PopupLinkModel): void => {
	void tool.action?.();
};
</script>

<template>
	<div :id="sectionId" :class="sectionClasses">
		<template v-if="name === 'popupError'">
			<div v-if="popup.ui.debug" class="popup-error-debug">{{ popup.ui.debug }}</div>
			<div v-if="popup.ui.error" class="popup-error">{{ popup.ui.error }}</div>
		</template>
		<PopupImage v-else-if="name === 'popupImage'" :image="popup.ui.image" />
		<PopupNav v-else-if="name === 'popupTopLinks'" :nodes="popup.ui.topLinks" />
		<PopupNav v-else-if="name === 'popupOtherLinks'" :nodes="popup.ui.otherLinks" />
		<PopupNav v-else-if="name === 'popupTitle'" :nodes="popup.ui.title" />
		<PopupNav v-else-if="name === 'popupRedirTopLinks'" :nodes="popup.ui.redir.topLinks" />
		<PopupNav v-else-if="name === 'popupRedirOtherLinks'" :nodes="popup.ui.redir.otherLinks" />
		<PopupNav v-else-if="name === 'popupRedirTitle'" :nodes="popup.ui.redir.title" />
		<PopupNav v-else-if="name === 'popupWarnRedir'" :nodes="popup.ui.redir.warn" />
		<PopupPreview v-else-if="name === 'popupUserData'" :blocks="popup.ui.userData" />
		<PopupHtml v-else-if="name === 'popupData'" :html-content="popup.ui.htmlData" />
		<PopupHtml v-else-if="name === 'popupRedirData'" :html-content="popup.ui.redir.htmlData" />
		<div v-else-if="name === 'popupMiscTools'" class="popup-misc-tools">
			<CdxButton
				v-for="(tool, index) in popup.ui.miscTools"
				:key="index"
				:title="tool.title"
				weight="quiet"
				size="small"
				@click="triggerTool(tool)"
				>{{ tool.label }}</CdxButton
			>
		</div>
		<PopupNav v-else-if="name === 'popupRedlink'" :nodes="popup.ui.redlink" />
		<hr v-else-if="name === 'popupPrePreviewSep' && popup.ui.prePreviewSep" />
		<template v-else-if="name === 'popupPreview'">
			<CdxButton
				v-if="popup.ui.previewButton"
				class="popup-preview-button"
				weight="quiet"
				size="small"
				@click="triggerPreviewButton"
				>{{ popup.ui.previewButton.label }}</CdxButton
			>
			<PopupPreview :blocks="popup.ui.preview" />
		</template>
		<PopupPreview v-else-if="name === 'popupSecondPreview'" :blocks="popup.ui.secondPreview" />
		<CdxButton
			v-else-if="name === 'popupPreviewMore' && popup.ui.previewMore"
			class="popup-more-link"
			weight="quiet"
			size="small"
			@click="triggerPreviewMore"
			>{{ popup.ui.previewMore.label }}</CdxButton
		>
		<PopupPreview v-else-if="name === 'popupPostPreview'" :blocks="popup.ui.postPreview" />
		<div v-else-if="name === 'popupFixDab'" class="popup-fix-dab">
			<template v-if="popup.ui.fixDab">
				<hr />
				{{ popup.ui.fixDab.label }}<br />
				<template v-for="(link, index) in popup.ui.fixDab.links" :key="index">
					<PopupLink :link="link" /><span v-if="index < popup.ui.fixDab.links.length - 1">, </span>
				</template>
			</template>
		</div>
		<slot v-if="name === 'popupRedir' || name === 'popupGroup'" />
	</div>
</template>

<style scoped lang="less">
.popup-misc-tools {
	display: flex;
	flex-wrap: wrap;
	gap: 0.25em;
}

.popup-more-link {
	display: block;
	margin-left: auto;
}
</style>
