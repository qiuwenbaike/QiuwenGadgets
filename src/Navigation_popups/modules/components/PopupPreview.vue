<script lang="ts">
import type {PreviewBlock, UserInfoEntry} from '../popupState';
import {type PropType, type VNodeChild, defineComponent, h} from 'vue';
import PopupDiff from './PopupDiff.vue';
import PopupHistoryTable from './PopupHistoryTable.vue';
import PopupHtml from './PopupHtml.vue';
import PopupLink from './PopupLink.vue';

const renderEntry = (entryText: UserInfoEntry): VNodeChild => {
	let content: VNodeChild = entryText.text;
	if (entryText.italic) {
		content = h('i', content);
	}
	if (entryText.bold) {
		content = h('b', content);
	}
	return content;
};

const renderBlock = (block: PreviewBlock, key: number): VNodeChild[] => {
	const nodes: VNodeChild[] = [];
	if (block.hrBefore) {
		nodes.push(h('hr', {key: `hr-${key}`}));
	}
	switch (block.kind) {
		case 'html':
			nodes.push(h(PopupHtml, {key, htmlContent: block.htmlContent}));
			break;
		case 'text':
			nodes.push(h('div', {key, class: 'popup-text'}, block.text));
			break;
		case 'links': {
			const links: VNodeChild[] = block.heading ? [h('h2', block.heading)] : [];
			block.links.forEach((link, linkIndex) => {
				links.push(h(PopupLink, {key: linkIndex, link}));
				if (linkIndex < block.links.length - 1) {
					links.push(', ');
				}
			});
			if (block.suffix) {
				links.push(block.suffix);
			}
			nodes.push(h('div', {key, class: 'popup-links-block'}, links));
			break;
		}
		case 'history':
			nodes.push(h(PopupHistoryTable, {key, rows: block.rows}));
			break;
		case 'userinfo': {
			const entries: VNodeChild[] = [];
			block.entries.forEach((entry, entryIndex) => {
				entries.push(renderEntry(entry));
				if (entryIndex < block.entries.length - 1) {
					entries.push(', ');
				}
			});
			nodes.push(h('div', {key, class: 'popup-userinfo'}, entries));
			break;
		}
		case 'diff':
			nodes.push(h(PopupDiff, {key, block}));
			break;
		case 'alt':
			nodes.push(h('div', {key, class: 'popup-alt'}, [h('b', block.label), ' ', block.text]));
			break;
		case 'shared':
			nodes.push(h('div', {key, class: 'popup-shared'}, [block.label, ': ', h(PopupLink, {link: block.link})]));
			break;
	}
	return nodes;
};

export default defineComponent({
	name: 'PopupPreview',
	props: {
		blocks: {type: Array as PropType<PreviewBlock[] | null | undefined>, default: null},
	},
	setup(props) {
		return () => {
			if (!props.blocks || props.blocks.length === 0) {
				return null;
			}
			const children: VNodeChild[] = [];
			props.blocks.forEach((block, index) => {
				children.push(...renderBlock(block, index));
			});
			return h('div', {class: 'popupPreview'}, children);
		};
	},
});
</script>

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
