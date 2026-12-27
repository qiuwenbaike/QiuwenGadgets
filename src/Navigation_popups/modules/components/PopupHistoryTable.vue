<script setup lang="ts">
import type {HistoryRow} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

defineProps<{
	rows: HistoryRow[];
}>();
</script>

<template>
	<table class="popup-history">
		<template v-for="(row, index) in rows" :key="index">
			<tr v-if="row.type === 'day'">
				<td colspan="4">
					<span class="popup_history_date">{{ row.label }}</span>
				</td>
			</tr>
			<tr v-else :class="row.index % 2 ? 'popup_history_row_odd' : 'popup_history_row_even'">
				<td>
					<template v-for="(link, linkIndex) in row.col1" :key="linkIndex">
						<PopupLink :link="link" /><template v-if="linkIndex < row.col1.length - 1"
							>&nbsp;|&nbsp;</template
						>
					</template>
				</td>
				<td><PopupLink :link="row.time" /></td>
				<td><b v-if="row.minorCol3">m </b><PopupLink :link="row.editor" /></td>
				<td><b v-if="row.minorCol4">m </b><PopupHtml :html-content="row.htmlComment" /></td>
			</tr>
		</template>
	</table>
</template>

<style scoped lang="less">
.popup-history {
	width: 100%;
	border-collapse: collapse;

	td {
		padding: 0.1em 0.25em;
		vertical-align: top;
	}
}
</style>
