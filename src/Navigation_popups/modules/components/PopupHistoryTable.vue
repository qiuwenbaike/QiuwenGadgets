<script lang="ts">
import {type PropType, type VNodeChild, defineComponent, h} from 'vue';
import type {HistoryRow} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

export default defineComponent({
	name: 'PopupHistoryTable',
	props: {
		rows: {type: Array as PropType<HistoryRow[]>, required: true},
	},
	setup(props) {
		return () => {
			const rows = props.rows.map((row, index) => {
				if (row.type === 'day') {
					return h('tr', {key: index}, [
						h('td', {colspan: 4}, [h('span', {class: 'popup_history_date'}, row.label)]),
					]);
				}
				const col1: VNodeChild[] = [];
				row.col1.forEach((link, linkIndex) => {
					col1.push(h(PopupLink, {key: linkIndex, link}));
					if (linkIndex < row.col1.length - 1) {
						col1.push('\u00a0|\u00a0');
					}
				});
				return h(
					'tr',
					{
						key: index,
						class: row.index % 2 ? 'popup_history_row_odd' : 'popup_history_row_even',
					},
					[
						h('td', col1),
						h('td', [h(PopupLink, {link: row.time})]),
						h('td', [row.minorCol3 ? h('b', 'm ') : null, h(PopupLink, {link: row.editor})]),
						h('td', [row.minorCol4 ? h('b', 'm ') : null, h(PopupHtml, {htmlContent: row.htmlComment})]),
					]
				);
			});
			return h('table', {class: 'popup-history'}, rows);
		};
	},
});
</script>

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
