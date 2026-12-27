// Vue 弹窗使用的响应式状态与视图模型定义
import {reactive} from 'vue';

export interface PopupLinkModel {
	label: string;
	href?: string | undefined;
	title?: string | undefined;
	wrapperClass?: string | undefined;
	className?: string | undefined;
	shortcut?: string | undefined;
	newWindow?: boolean | undefined;
	noPopup?: boolean | undefined;
	action?: (() => void | Promise<void>) | undefined;
}

export interface NavLinkNode {
	type: 'link';
	link: PopupLinkModel;
	bold?: boolean | undefined;
}

export interface NavTextNode {
	type: 'text';
	text: string;
	bold?: boolean | undefined;
}

export interface NavMenuRow {
	type: 'row';
	inline: boolean;
	nodes: NavNode[];
}

export type NavMenuItem = NavMenuRow | {type: 'hr'};

export interface NavMenuNode {
	type: 'menu';
	title?: string | undefined;
	items: NavMenuItem[];
}

export type NavNode = NavLinkNode | NavTextNode | {type: 'break'} | {type: 'hr'} | NavMenuNode;

export interface LayoutNode {
	key: string;
	name: string;
	children?: LayoutNode[];
}

export interface PopupImageState {
	url: string;
	width: number;
	href?: string | undefined;
	title?: string | undefined;
	togglable?: boolean | undefined;
}

export interface PopupButtonModel {
	label: string;
	action: () => void;
}

export interface FixDabModel {
	label: string;
	links: PopupLinkModel[];
}

export interface UserInfoEntry {
	text: string;
	bold?: boolean | undefined;
	italic?: boolean | undefined;
}

export interface DiffDateRow {
	label: PopupLinkModel;
	date: string;
}

export type HistoryRow =
	| {type: 'day'; label: string}
	| {
			type: 'edit';
			index: number;
			col1: PopupLinkModel[];
			time: PopupLinkModel;
			editor: PopupLinkModel;
			minorCol3: boolean;
			minorCol4: boolean;
			htmlComment: string;
	  };

export interface DiffBlockModel {
	kind: 'diff';
	dates: DiffDateRow[];
	htmlChunks: string[];
	truncated: boolean;
	truncatedText: string;
	hrBefore?: boolean | undefined;
}

export type PreviewBlock =
	| {kind: 'html'; htmlContent: string; hrBefore?: boolean | undefined}
	| {kind: 'text'; text: string; hrBefore?: boolean | undefined}
	| {
			kind: 'links';
			heading?: string | undefined;
			links: PopupLinkModel[];
			suffix?: string | undefined;
			hrBefore?: boolean | undefined;
	  }
	| {kind: 'history'; rows: HistoryRow[]; hrBefore?: boolean | undefined}
	| {kind: 'userinfo'; entries: UserInfoEntry[]; hrBefore?: boolean | undefined}
	| DiffBlockModel
	| {kind: 'alt'; label: string; text: string; hrBefore?: boolean | undefined}
	| {kind: 'shared'; label: string; link: PopupLinkModel; hrBefore?: boolean | undefined};

export interface PopupRedirState {
	warn: NavNode[] | null;
	topLinks: NavNode[] | null;
	title: NavNode[] | null;
	htmlData: string | null;
	otherLinks: NavNode[] | null;
}

export interface SelectionPreviewState {
	blocks: PreviewBlock[] | null;
}

export interface PopupUIState {
	debug: string | null;
	error: string | null;
	image: PopupImageState | null;
	title: NavNode[] | null;
	topLinks: NavNode[] | null;
	otherLinks: NavNode[] | null;
	userData: PreviewBlock[] | null;
	htmlData: string | null;
	miscTools: PopupLinkModel[];
	redlink: NavNode[] | null;
	prePreviewSep: boolean;
	preview: PreviewBlock[] | null;
	secondPreview: PreviewBlock[] | null;
	previewButton: PopupButtonModel | null;
	previewMore: PopupButtonModel | null;
	postPreview: PreviewBlock[] | null;
	fixDab: FixDabModel | null;
	redir: PopupRedirState;
	redirActive: boolean;
	layout: LayoutNode[];
}

const createRedirState = (): PopupRedirState => {
	return {
		warn: null,
		topLinks: null,
		title: null,
		htmlData: null,
		otherLinks: null,
	};
};

const createInitialState = (): PopupUIState => {
	return {
		debug: null,
		error: null,
		image: null,
		title: null,
		topLinks: null,
		otherLinks: null,
		userData: null,
		htmlData: null,
		miscTools: [],
		redlink: null,
		prePreviewSep: false,
		preview: null,
		secondPreview: null,
		previewButton: null,
		previewMore: null,
		postPreview: null,
		fixDab: null,
		redir: createRedirState(),
		redirActive: false,
		layout: [],
	};
};

const popupStates = new Map<number, PopupUIState>();

const createPopupState = (): PopupUIState => {
	return reactive(createInitialState()) as PopupUIState;
};

const resetPopupState = (state: PopupUIState): void => {
	const fresh = createInitialState();
	state.debug = fresh.debug;
	state.error = fresh.error;
	state.image = fresh.image;
	state.title = fresh.title;
	state.topLinks = fresh.topLinks;
	state.otherLinks = fresh.otherLinks;
	state.userData = fresh.userData;
	state.htmlData = fresh.htmlData;
	state.miscTools = [];
	state.redlink = fresh.redlink;
	state.prePreviewSep = fresh.prePreviewSep;
	state.preview = fresh.preview;
	state.secondPreview = fresh.secondPreview;
	state.previewButton = fresh.previewButton;
	state.previewMore = fresh.previewMore;
	state.postPreview = fresh.postPreview;
	state.fixDab = fresh.fixDab;
	state.redir = createRedirState();
	state.redirActive = fresh.redirActive;
	state.layout = fresh.layout;
};

const registerPopupState = (idNumber: number, state: PopupUIState): void => {
	popupStates.set(idNumber, state);
};

const getPopupStateById = (idNumber: number): PopupUIState | undefined => {
	return popupStates.get(idNumber);
};

export {createPopupState, getPopupStateById, registerPopupState, resetPopupState};
