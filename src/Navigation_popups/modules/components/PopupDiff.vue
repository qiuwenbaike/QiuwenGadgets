<script lang="ts">
import {type PropType, type VNodeChild, defineComponent, h} from 'vue';
import type {DiffBlockModel} from '../popupState';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

export default defineComponent({
	name: 'PopupDiff',
	props: {
		block: {type: Object as PropType<DiffBlockModel>, required: true},
	},
	setup(props) {
		return () => {
			const {block} = props;
			const children: VNodeChild[] = [h('hr')];
			if (block.dates.length) {
				const rows = block.dates.map((row, index) => {
					return h('tr', {key: index}, [h('td', [h(PopupLink, {link: row.label})]), h('td', row.date)]);
				});
				children.push(h('table', {class: 'popup_diff_dates'}, rows), h('hr'));
			}
			block.htmlChunks.forEach((chunk, index) => {
				if (index > 0) {
					children.push(h('hr'));
				}
				children.push(h(PopupHtml, {htmlContent: chunk}));
			});
			if (block.truncated) {
				children.push(h('hr'), h('b', block.truncatedText));
			}
			return h('div', {class: 'popup-diff'}, children);
		};
	},
});
</script>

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
