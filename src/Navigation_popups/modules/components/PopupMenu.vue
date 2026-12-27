<script lang="ts">
import {CdxButton, CdxIcon} from '@wikimedia/codex';
import {type PropType, type VNodeChild, defineComponent, h, onBeforeUnmount, onMounted, ref} from 'vue';
import type {NavMenuNode} from '../popupState';
import {cdxIconDownTriangle} from '../icons';
import {renderNavNode} from './navRender';

const downIcon = {path: cdxIconDownTriangle};

export default defineComponent({
	name: 'PopupMenu',
	props: {
		menu: {type: Object as PropType<NavMenuNode>, required: true},
	},
	setup(props) {
		const open = ref(false);
		const root = ref<HTMLElement | null>(null);

		const setOpen = (value: boolean): void => {
			open.value = value;
		};
		const toggle = (): void => {
			open.value = !open.value;
		};
		const closeOnOutsideClick = (event: MouseEvent): void => {
			const rootElement = root.value;
			if (rootElement && event.target instanceof Node && !rootElement.contains(event.target)) {
				open.value = false;
			}
		};
		const onKeydown = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') {
				open.value = false;
			}
		};

		onMounted(() => {
			document.addEventListener('click', closeOnOutsideClick);
		});
		onBeforeUnmount(() => {
			document.removeEventListener('click', closeOnOutsideClick);
		});

		return () => {
			const items: VNodeChild[] = props.menu.items.map((item, index) => {
				if (item.type === 'hr') {
					return h('li', {key: index, class: 'popup-menu__divider', role: 'separator'});
				}
				const rowNodes = item.nodes.map((node, nodeIndex) => {
					return renderNavNode(node, nodeIndex);
				});
				return h(
					'li',
					{
						key: index,
						class: ['popup-menu__row', {'popup-menu__row--inline': item.inline}],
						role: 'none',
					},
					rowNodes
				);
			});
			return h(
				'span',
				{
					ref: root,
					class: 'popup-menu-wrapper',
					onMouseenter: () => {
						setOpen(true);
					},
					onMouseleave: () => {
						setOpen(false);
					},
					onKeydown,
				},
				[
					h(
						CdxButton,
						{
							class: 'popup-menu-trigger',
							weight: 'quiet',
							size: 'small',
							'aria-expanded': open.value,
							'aria-haspopup': 'true',
							onClick: (event: MouseEvent) => {
								event.stopPropagation();
								toggle();
							},
						},
						{
							default: () => [
								h('span', props.menu.title ?? ''),
								h(CdxIcon, {icon: downIcon, size: 'x-small'}),
							],
						}
					),
					h(
						'ul',
						{
							class: 'popup-menu',
							role: 'menu',
							style: open.value ? undefined : {display: 'none'},
						},
						items
					),
				]
			);
		};
	},
});
</script>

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
