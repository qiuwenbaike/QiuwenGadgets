<script setup lang="ts">
import type {NavNode} from '../popupState';
import PopupLink from './PopupLink.vue';
import PopupMenu from './PopupMenu.vue';

defineProps<{
	nodes: NavNode[] | null | undefined;
}>();
</script>

<template>
	<template v-if="nodes">
		<template v-for="(node, index) in nodes" :key="index">
			<template v-if="node.type === 'link'">
				<b v-if="node.bold"><PopupLink :link="node.link" /></b>
				<PopupLink v-else :link="node.link" />
			</template>
			<b v-else-if="node.type === 'text' && node.bold">{{ node.text }}</b>
			<span v-else-if="node.type === 'text'">{{ node.text }}</span>
			<br v-else-if="node.type === 'break'" />
			<hr v-else-if="node.type === 'hr'" />
			<PopupMenu v-else-if="node.type === 'menu'" :menu="node" />
		</template>
	</template>
</template>
