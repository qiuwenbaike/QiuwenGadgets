<script setup lang="ts">
import PopupPreview from './PopupPreview.vue';
import type {SelectionPreviewState} from '../popupState';

defineProps<{
	state: SelectionPreviewState;
}>();
</script>

<template>
	<PopupPreview :blocks="state.blocks" />
</template>
