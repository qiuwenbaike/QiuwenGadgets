// 编辑框选区预览（原 selpop.js）：以 Vue 组件挂载到 #selectionPreview。
import {type App as VueApp, createApp, reactive} from 'vue';
import {mouseOverWikiLink2, newNavpopup, prepPreviewmaker, setupTooltips} from './actions';
import SelectionPreview from './components/SelectionPreview.vue';
import type {SelectionPreviewState} from './popupState';
import {Title} from './titles';
import {getValueOf} from './options';
import {pg} from './pg';
import {runStopPopupTimer} from './mouseout';

let selectionApp: VueApp<Element> | null = null;
let selectionState: SelectionPreviewState | null = null;
let selectionRoot: HTMLElement | null = null;

const getEditboxSelection = () => {
	let editbox: HTMLTextAreaElement | undefined;
	try {
		editbox = document.editform?.wpTextbox1;
	} catch {
		return;
	}
	const selStart = editbox!.selectionStart;
	const selEnd = editbox!.selectionEnd;
	return editbox!.value.substring(selStart, selEnd);
};
const doSelectionPopup = () => {
	// popup if the selection looks like [[foo|anything afterwards at all
	// or [[foo|bar]]text without ']]'
	// or [[foo|bar]]
	const sel = getEditboxSelection() as string;
	const open = sel.indexOf('[[');
	const pipe = sel.indexOf('|');
	const close = sel.indexOf(']]');
	if (open === -1 || (pipe === -1 && close === -1)) {
		return;
	}
	if ((pipe !== -1 && open > pipe) || (close !== -1 && open > close)) {
		return;
	}
	const article = new Title(sel.substring(open + 2, pipe < 0 ? close : pipe));
	if (getValueOf('popupOnEditSelection') === 'boxpreview') {
		return doSeparateSelectionPopup(sel, article);
	}
	if (close > 0 && sel.slice(Math.max(0, close + 2)).includes('[[')) {
		return;
	}
	const a = document.createElement('a');
	a.href = pg.wiki.titlebase + article.urlString();
	mouseOverWikiLink2(a);
	if (a.navpopup) {
		a.navpopup.addHook(
			() => {
				runStopPopupTimer(a.navpopup);
			},
			'unhide',
			'after'
		);
	}
};
const doSeparateSelectionPopup = (str: string, article: Title) => {
	let div: HTMLElement | null = document.querySelector('#selectionPreview');
	if (!div) {
		div = document.createElement('div');
		div.id = 'selectionPreview';
		try {
			const box = document.editform!.wpTextbox1!;
			box.parentNode!.insertBefore(div, box);
		} catch {
			return;
		}
	}
	const p = prepPreviewmaker(str, article, newNavpopup(document.createElement('a'), article));
	p.makePreview();
	if (!selectionApp || !selectionState || selectionRoot !== div || !div.isConnected) {
		selectionState = reactive<SelectionPreviewState>({blocks: null});
		selectionApp = createApp(SelectionPreview, {state: selectionState});
		selectionApp.mount(div);
		selectionRoot = div;
		setupTooltips(div);
	}
	selectionState.blocks = p.html ? [{kind: 'html', htmlContent: p.html}] : null;
};

export {doSelectionPopup, doSeparateSelectionPopup, getEditboxSelection};
