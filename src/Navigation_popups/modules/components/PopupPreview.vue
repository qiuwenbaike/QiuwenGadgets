<script setup lang="ts">
import PopupDiff from './PopupDiff.vue';
import PopupHistoryTable from './PopupHistoryTable.vue';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';
import type {PreviewBlock} from '../popupState';

defineProps<{
	blocks: PreviewBlock[] | null | undefined;
}>();
</script>

<template>
	<div v-if="blocks && blocks.length" class="popupPreview">
		<template v-for="(block, index) in blocks" :key="index">
			<hr v-if="block.hrBefore" />
			<PopupHtml v-if="block.kind === 'html'" :html-content="block.htmlContent" />
			<div v-else-if="block.kind === 'text'" class="popup-text">{{ block.text }}</div>
			<div v-else-if="block.kind === 'links'" class="popup-links-block">
				<h2 v-if="block.heading">{{ block.heading }}</h2>
				<template v-for="(link, linkIndex) in block.links" :key="linkIndex">
					<PopupLink :link="link" /><template v-if="linkIndex < block.links.length - 1">, </template>
				</template>
				<span v-if="block.suffix">{{ block.suffix }}</span>
			</div>
			<PopupHistoryTable v-else-if="block.kind === 'history'" :rows="block.rows" />
			<div v-else-if="block.kind === 'userinfo'" class="popup-userinfo">
				<template v-for="(entry, entryIndex) in block.entries" :key="entryIndex">
					<b v-if="entry.bold"
						><i v-if="entry.italic">{{ entry.text }}</i
						><template v-else>{{ entry.text }}</template></b
					>
					<i v-else-if="entry.italic">{{ entry.text }}</i>
					<template v-else>{{ entry.text }}</template>
					<template v-if="entryIndex < block.entries.length - 1">, </template>
				</template>
			</div>
			<PopupDiff v-else-if="block.kind === 'diff'" :block="block" />
			<div v-else-if="block.kind === 'alt'" class="popup-alt">
				<b>{{ block.label }}</b> {{ block.text }}
			</div>
			<div v-else-if="block.kind === 'shared'" class="popup-shared">
				{{ block.label }}: <PopupLink :link="block.link" />
			</div>
		</template>
	</div>
</template>

<style scoped lang="less">
.popupPreview {
	word-wrap: break-word;

	:deep(a) {
		&.extiw {
			padding: 0;
			background: none;
			color: #36b;
		}
	}

	:deep(.external) {
		color: #36b;
	}

	:deep(.plainlinks a) {
		padding: 0 !important;
		background: none !important;
	}
}

.popup-links-block,
.popup-userinfo {
	display: inline;
}

.popup-text {
	display: inline;
}
</style>
