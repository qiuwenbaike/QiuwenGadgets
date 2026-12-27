<script setup lang="ts">
import type {DiffBlockModel} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

defineProps<{
	block: DiffBlockModel;
}>();
</script>

<template>
	<div class="popup-diff">
		<hr />
		<template v-if="block.dates.length">
			<table class="popup_diff_dates">
				<tr v-for="(row, index) in block.dates" :key="index">
					<td><PopupLink :link="row.label" /></td>
					<td>{{ row.date }}</td>
				</tr>
			</table>
			<hr />
		</template>
		<template v-for="(chunk, index) in block.htmlChunks" :key="index">
			<hr v-if="index > 0" />
			<PopupHtml :html-content="chunk" />
		</template>
		<template v-if="block.truncated">
			<hr />
			<b>{{ block.truncatedText }}</b>
		</template>
	</div>
</template>

<style scoped lang="less">
.popup-diff {
	:deep(ins.popupDiff) {
		background: #afe;
	}

	:deep(del.popupDiff) {
		background: #ffe6e6;
	}
}

.popup_diff_dates {
	background: none;
	font-style: italic;
}
</style>
