// API 预览（原 querypreview.js）：生成结构化 PreviewBlock 供 Vue 渲染页历史、贡献、用户信息等。
import type {HistoryRow, PopupLinkModel, PreviewBlock, UserInfoEntry} from '../../Navigation_popups/modules/popupState';
import {Previewmaker, prepPreviewmaker} from './previewmaker';
import type {Dow} from '../../Navigation_popups/modules/types';
import type {Navpopup} from '../../Navigation_popups/modules/navpopup';
import type {Title} from '../../Navigation_popups/modules/titles';
import {runtime} from 'ext.gadget.Navigation_popups';

const {
	anyChild,
	completedNavpopTask,
	getJsObj,
	getMwApi,
	getPageInfo,
	getPageWithCaching,
	getPopupStateById,
	getRevisionContent,
	getRevisionContentModel,
	getValueOf,
	insertPreview,
	pendingNavpopTask,
	pg,
	popupString,
	tprintf,
} = runtime;

// loadAPIPreview / showAPIPreview 支持的查询类型
type QueryPreviewType =
	'backlinks' | 'category' | 'contribs' | 'history' | 'imagepagepreview' | 'imagelinks' | 'revision' | 'userinfo';
// MediaWiki API 返回的 revision 对象（formatversion=2，本模块消费的最小字段集）
interface ApiRevision {
	comment?: string;
	commenthidden?: boolean;
	// 未指定 rvslots 时的旧格式（见 revisionContent.ts）
	content?: string;
	contentmodel?: string;
	minor?: boolean;
	// rvslots=main 时正文位于 slots.main（见 revisionContent.ts）
	slots?: Record<string, {content?: string; contentmodel?: string} | undefined>;
	revid: number;
	timestamp: string;
	title: string;
	user?: string;
	userhidden?: boolean;
}
interface ApiPage {
	imagerepository?: string;
	missing?: boolean;
	revisions?: ApiRevision[];
}
// action=query&list=users|usercontribs|blocks 响应（userinfo 预览）的最小结构
interface ApiUserInfo {
	blockedby?: string;
	blockpartial?: boolean;
	editcount?: number;
	gender?: string;
	groups?: string[];
	invalid?: string;
	missing?: string;
	registration?: string;
}
interface ApiGlobalUserInfo {
	groups?: string[];
	hidden?: unknown;
	locked?: unknown;
	unattached?: {wiki: string}[];
}
interface ApiBlock {
	rangeend: string;
	rangestart: string;
	restrictions?: string | string[];
}
interface ApiUserInfoQuery {
	blocks?: ApiBlock[];
	globaluserinfo?: ApiGlobalUserInfo;
	users?: ApiUserInfo[];
	usercontribs?: {timestamp: string}[];
}
type PreviewGenerator = (article: Title, download: Dow, navpop: Navpopup) => PreviewBlock[] | undefined;

const loadAPIPreview = (queryType: QueryPreviewType, article: Title, navpop: Navpopup) => {
	const art = new runtime.Title(article).urlString();
	let url = `${pg.wiki.apiwikibase}?format=json&formatversion=2&action=query&`;
	let blocksGenerator: PreviewGenerator = () => {
		void mw.notify('invalid html generator', {tag: 'popups', type: 'error'});
		return undefined;
	};
	let usernameart = '';
	switch (queryType) {
		case 'history':
			url += `titles=${art}&prop=revisions&rvlimit=${getValueOf('popupHistoryPreviewLimit')}`;
			blocksGenerator = APIhistoryPreviewHTML;
			break;
		case 'category':
			url += `list=categorymembers&cmtitle=${art}`;
			blocksGenerator = APIcategoryPreviewHTML;
			break;
		case 'userinfo': {
			const username = new runtime.Title(article).userName();
			// userName() 为 null 时与原版隐式转 "null" 一样不构成有效用户链接，回退空串
			usernameart = encodeURIComponent(username?.toString() ?? '');
			url += pg.re.ipUser.test(username?.toString() ?? '')
				? `list=blocks&bkprop=range|restrictions&bkip=${usernameart}`
				: `list=users|usercontribs&usprop=blockinfo|groups|editcount|registration|gender&ususers=${usernameart}&meta=globaluserinfo&guiprop=groups|unattached&guiuser=${usernameart}&uclimit=1&ucprop=timestamp&ucuser=${usernameart}`;
			blocksGenerator = APIuserInfoPreviewHTML;
			break;
		}
		case 'contribs':
			usernameart = encodeURIComponent(new runtime.Title(article).userName()?.toString() ?? '');
			url += `list=usercontribs&ucuser=${usernameart}&uclimit=${getValueOf('popupContribsPreviewLimit')}`;
			blocksGenerator = APIcontribsPreviewHTML;
			break;
		case 'imagepagepreview': {
			let trail = '';
			if (getValueOf('popupImageLinks')) {
				trail = `&list=imageusage&iutitle=${art}`;
			}
			url += `titles=${art}&prop=revisions|imageinfo&rvprop=content&rvslots=main${trail}`;
			blocksGenerator = APIimagepagePreviewHTML;
			break;
		}
		case 'backlinks':
			url += `list=backlinks&bltitle=${art}`;
			blocksGenerator = APIbacklinksPreviewHTML;
			break;
		case 'revision':
			url += article.oldid ? `revids=${article.oldid}` : `titles=${article.removeAnchor().urlString()}`;
			url +=
				'&prop=revisions|pageprops|info|images|categories&rvprop=ids|timestamp|flags|comment|user|content&rvslots=main&cllimit=max&imlimit=max';
			blocksGenerator = APIrevisionPreviewHTML;
			break;
	}
	pendingNavpopTask(navpop);
	const callback = (d: Dow) => {
		log('callback of API functions was hit');
		if (queryType === 'userinfo') {
			// We need to do another API request
			fetchUserGroupNames(d.data!).then(() => {
				showAPIPreview(queryType, blocksGenerator(article, d, navpop), navpop, d);
			});
			return;
		}
		showAPIPreview(queryType, blocksGenerator(article, d, navpop), navpop, d);
	};
	const go = () => {
		getPageWithCaching(url, callback, navpop);
		return true;
	};
	if (navpop.visible || !getValueOf('popupLazyDownloads')) {
		go();
	} else {
		navpop.addHook(go, 'unhide', 'before', `DOWNLOAD_${queryType}_QUERY_DATA`);
	}
};
const linkList = (list: string[]): PopupLinkModel[] => {
	const sorted = [...list].sort((x, y) => {
		return x === y ? 0 : x < y ? -1 : 1;
	});
	return sorted.map((element) => {
		return {
			label: element.split(' ').join('\u00a0'),
			href: pg.wiki.titlebase + new runtime.Title(element).urlString(),
		};
	});
};
const getTimeOffset = () => {
	const tz = mw.user.options.get('timecorrection');
	if (tz && tz.includes('|')) {
		// New format
		return Number.parseInt(tz.split('|')[1], 10);
	}
	return 0;
};
const getTimeZone = () => {
	if (!pg.user.timeZone) {
		const tz = mw.user.options.get('timecorrection');
		pg.user.timeZone = 'UTC';
		if (tz) {
			const tzComponents = tz.split('|');
			if (tzComponents.length === 3 && tzComponents[0] === 'ZoneInfo') {
				[, , pg.user.timeZone] = tzComponents;
			} else {
				errlog(`Unexpected timezone information: ${tz}`);
			}
		}
	}
	return pg.user.timeZone;
};
const useTimeOffset = () => {
	const tz = mw.user.options.get('timecorrection');
	if (tz && !tz.includes('ZoneInfo|')) {
		// System| Default system time, default for users who didn't configure timezone
		// Offset| Manual defined offset by user
		return true;
	}
	return false;
};
const getLocales = () => {
	if (!pg.user.locales) {
		let userLanguage: string = document.querySelector('html')!.getAttribute('lang') ?? ''; // make sure we have HTML locale
		if (getValueOf('popupLocale')) {
			userLanguage = getValueOf('popupLocale');
		} else if (userLanguage === 'en') {
			// en.wp tends to treat this as international english / unspecified
			// but we have more specific settings in user options
			userLanguage = getMWDateFormat() === 'mdy' ? 'en-US' : 'en-GB';
		}
		pg.user.locales = Intl.DateTimeFormat.supportedLocalesOf([userLanguage, navigator.language]);
	}
	return pg.user.locales;
};
const getMWDateFormat = () => {
	return mw.user.options.get('date');
};
const makeLink = (label: string, href: string): PopupLinkModel => {
	return {label, href};
};
const editPreviewTable = (article: Title, h: ApiRevision[], reallyContribs?: boolean): HistoryRow[] => {
	const rows: HistoryRow[] = [];
	let day: string | undefined;
	let curart = article;
	let page: string | undefined;
	const firstRevid = h[0]?.revid;
	for (const [i, element] of h.entries()) {
		if (reallyContribs) {
			page = element.title;
			curart = new runtime.Title(page);
		}
		const minor = Boolean(element.minor);
		const editDate = new Date(element.timestamp);
		const thisDay = formatDateTime(editDate, 'date');
		const thisTime = formatDateTime(editDate, 'time');
		if (thisDay !== day) {
			day = thisDay;
			rows.push({type: 'day', label: thisDay});
		}
		let col1: PopupLinkModel[];
		if (reallyContribs) {
			const revTitle = new runtime.Title(element.title);
			col1 = [
				makeLink(
					popupString('diff'),
					`${pg.wiki.titlebase}${revTitle.urlString()}&diff=prev&oldid=${element.revid}`
				),
				makeLink(popupString('hist'), `${pg.wiki.titlebase}${revTitle.urlString()}&action=history`),
			];
		} else {
			col1 = [
				makeLink(
					popupString('cur'),
					`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&diff=${String(firstRevid)}&oldid=${element.revid}`
				),
				makeLink(
					popupString('last'),
					`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&diff=prev&oldid=${element.revid}`
				),
			];
		}
		const timeLink = makeLink(
			thisTime,
			`${pg.wiki.titlebase}${new runtime.Title(curart).urlString()}&oldid=${element.revid}`
		);
		let editorLink: PopupLinkModel;
		if (reallyContribs) {
			editorLink = makeLink(page ?? '', pg.wiki.titlebase + curart.urlString());
		} else {
			const {user} = element;
			if (element.userhidden) {
				editorLink = makeLink(popupString('revdel'), String(getValueOf('popupRevDelUrl')));
			} else if (pg.re.ipUser.test(user ?? '')) {
				editorLink = makeLink(
					user ?? '',
					`${pg.wiki.titlebase + mw.config.get('wgFormattedNamespaces')[pg.nsSpecialId!]}:Contributions&target=${new runtime.Title(
						user
					).urlString()}`
				);
			} else {
				editorLink = makeLink(
					user ?? '',
					`${pg.wiki.titlebase + mw.config.get('wgFormattedNamespaces')[pg.nsUserId!]}:${new runtime.Title(user).urlString()}`
				);
			}
		}
		let htmlComment = '';
		const c = element.comment || element.content;
		if (c) {
			htmlComment = new Previewmaker(c, new runtime.Title(curart).toUrl()).editSummaryPreview();
		} else if (element.commenthidden) {
			htmlComment = pg.escapeQuotesHTML(popupString('revdel'));
		}
		rows.push({
			type: 'edit',
			index: i,
			col1,
			time: timeLink,
			editor: editorLink,
			minorCol3: Boolean(reallyContribs && minor),
			minorCol4: Boolean(!reallyContribs && minor),
			htmlComment,
		});
	}
	return rows;
};
const adjustDate = (date: Date, offset: number): Date => new Date(+date + offset * 60 * 1000);
const convertTimeZone = (date: Date, timeZone: string): Date => new Date(date.toLocaleString('en-US', {timeZone}));
const pad2 = (value: number): string => String(value).padStart(2, '0');
const formatIso = (date: Date, utc: boolean): [string, string] => {
	const year = utc ? date.getUTCFullYear() : date.getFullYear();
	const month = (utc ? date.getUTCMonth() : date.getMonth()) + 1;
	const day = utc ? date.getUTCDate() : date.getDate();
	const hours = utc ? date.getUTCHours() : date.getHours();
	const minutes = utc ? date.getUTCMinutes() : date.getMinutes();
	const seconds = utc ? date.getUTCSeconds() : date.getSeconds();
	return [`${year}-${pad2(month)}-${pad2(day)}`, `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`];
};
const formatDateTime = (date: Date, part: 'date' | 'time' | 'datetime'): string => {
	const offsetMode = useTimeOffset();
	let iso: [string, string] | undefined;
	if (offsetMode) {
		iso = formatIso(adjustDate(date, getTimeOffset()), true);
	} else if (getMWDateFormat() === 'ISO 8601') {
		iso = formatIso(convertTimeZone(date, getTimeZone()), false);
	}
	if (iso) {
		if (part === 'date') {
			return iso[0];
		}
		if (part === 'time') {
			return iso[1];
		}
		return `${iso[0]}${offsetMode ? ' ' : 'T'}${iso[1]}`;
	}
	const optionKey = {
		date: 'popupDateFormatterOptions',
		time: 'popupTimeFormatterOptions',
		datetime: 'popupDateTimeFormatterOptions',
	}[part];
	const options = getValueOf(optionKey);
	options.timeZone = getTimeZone();
	const locales = getLocales();
	if (part === 'date') {
		return date.toLocaleDateString(locales, options);
	}
	if (part === 'time') {
		return date.toLocaleTimeString(locales, options);
	}
	return date.toLocaleString(locales, options);
};
const fetchUserGroupNames = (userinfoResponse: string) => {
	const queryObj = getJsObj(userinfoResponse).query;
	const user = anyChild(queryObj.users);
	const messages = [];
	if (user.groups) {
		for (const groupName of user.groups) {
			if (!['*', 'user', 'autoconfirmed'].includes(groupName)) {
				messages.push(`group-${groupName}-member`);
			}
		}
	}
	if (queryObj.globaluserinfo && queryObj.globaluserinfo.groups) {
		for (const groupName of queryObj.globaluserinfo.groups) {
			messages.push(`group-${groupName}-member`);
		}
	}
	return getMwApi().loadMessagesIfMissing(messages);
};
const showAPIPreview = (
	queryType: QueryPreviewType,
	blocks: PreviewBlock[] | undefined,
	navpop: Navpopup,
	download?: Dow
) => {
	// DJ: done
	completedNavpopTask(navpop);
	switch (queryType) {
		case 'imagelinks':
		case 'category':
			navpop.ui.postPreview = blocks ?? null;
			return;
		case 'userinfo':
			navpop.ui.userData = blocks ?? null;
			return;
		case 'revision':
			if (blocks) {
				// The generator reports a failure (e.g. no revision content): show it instead of falling
				// back to rendering the raw API JSON (batchcomplete/warnings/…) as the preview text.
				navpop.ui.preview = blocks;
			} else {
				insertPreview(download!);
			}
			return;
		default:
			navpop.ui.preview = blocks ?? null;
	}
};
const APIrevisionPreviewHTML = (_article: Title, download: Dow): PreviewBlock[] | undefined => {
	try {
		const jsObj = getJsObj(download.data!);
		const page = anyChild(jsObj.query.pages);
		if (!page) {
			download.owner = undefined;
			return undefined;
		}
		if (page.missing) {
			// TODO we need to fix this proper later on
			download.owner = undefined;
			return undefined;
		}
		const revision = page.revisions?.[0];
		const content = getRevisionContent(revision);
		if (content === null || !revision) {
			// Never let the raw API JSON (batchcomplete/warnings/…) be rendered as the preview text
			download.data = '';
			return [{kind: 'text', text: popupString('Revision preview failed :(')}];
		}
		download.data = content;
		download.lastModified = new Date(revision.timestamp);
		return undefined;
	} catch {
		return [{kind: 'text', text: 'Revision preview failed :('}];
	}
};
const APIbacklinksPreviewHTML = (_article: Title, download: Dow): PreviewBlock[] => {
	try {
		const jsObj = getJsObj(download.data!);
		const list = jsObj.query.backlinks;
		if (!list) {
			return [{kind: 'text', text: popupString('No backlinks found')}];
		}
		const links: PopupLinkModel[] = [];
		for (const element of list) {
			const t = new runtime.Title(element.title);
			links.push({label: t.toString(), href: `${pg.wiki.titlebase}${t.urlString()}`});
		}
		if (jsObj.continue && jsObj.continue.blcontinue) {
			return [{kind: 'links', links, suffix: popupString(' and more')}];
		}
		return [{kind: 'links', links}];
	} catch {
		return [{kind: 'text', text: 'backlinksPreviewHTML went wonky'}];
	}
};
pg.fn.APIsharedImagePagePreviewHTML = (obj: {query?: {pages?: Record<string, ApiPage>}; requestid: number}) => {
	log('APIsharedImagePagePreviewHTML');
	const popupid = obj.requestid;
	if (obj.query && obj.query.pages) {
		const page = anyChild(obj.query.pages);
		const first = page?.revisions?.[0];
		const content = getRevisionContentModel(first) === 'wikitext' ? getRevisionContent(first) : null;
		if (typeof content === 'string' && pg && pg.current && pg.current.link && pg.current.link.navpopup) {
			/* Not entirely safe, but the best we can do */
			const currentPopup = pg.current.link.navpopup;
			const p = new Previewmaker(content, currentPopup.article.toString(), currentPopup);
			p.makePreview();
			const state = getPopupStateById(popupid);
			if (state) {
				state.secondPreview = [{kind: 'html', htmlContent: p.html}];
			}
		}
	}
};
const APIimagepagePreviewHTML = (article: Title, download: Dow, navpop: Navpopup): PreviewBlock[] => {
	try {
		const jsObj = getJsObj(download.data!);
		const page = anyChild(jsObj.query.pages);
		const revision = page?.revisions?.[0];
		const content = getRevisionContentModel(revision) === 'wikitext' ? getRevisionContent(revision) : null;
		const blocks: PreviewBlock[] = [];
		let alt: string | undefined = '';
		try {
			alt = (navpop.parentAnchor!.childNodes[0] as HTMLImageElement | undefined)?.alt;
		} catch {
			/* empty */
		}
		if (alt) {
			blocks.push({kind: 'alt', label: popupString('Alt text:'), text: alt, hrBefore: true});
		}
		if (typeof content === 'string') {
			const p = prepPreviewmaker(content, article, navpop);
			p.makePreview();
			if (p.html) {
				blocks.push({kind: 'html', htmlContent: p.html, hrBefore: true});
			}
			if (getValueOf('popupSummaryData')) {
				const info = getPageInfo(content, download);
				log(info);
				navpop.ui.htmlData = info;
			}
		}
		if (page && page.imagerepository === 'shared') {
			const art = new runtime.Title(article);
			const encart = encodeURIComponent(`File:${art.stripNamespace()}`);
			const shared_url =
				`${pg.wiki.apicommonsbase}?format=json&formatversion=2` +
				'&callback=pg.fn.APIsharedImagePagePreviewHTML' +
				`&requestid=${navpop.idNumber!}&action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encart}`;
			const descriptionLink: PopupLinkModel = {
				label: popupString('Description page'),
				href: `${pg.wiki.commonsbase}?title=${encart}`,
			};
			blocks.push({
				kind: 'shared',
				label: popupString('Image from Qiuwen Baike'),
				link: descriptionLink,
				hrBefore: true,
			});
			mw.loader.load(shared_url);
		}
		navpop.ui.postPreview = APIimagelinksPreviewHTML(article, download);
		return blocks;
	} catch {
		return [{kind: 'text', text: 'API imagepage preview failed :('}];
	}
};
const APIimagelinksPreviewHTML = (_article: Title, download: Dow): PreviewBlock[] => {
	try {
		const jsobj = getJsObj(download.data!);
		const list = jsobj.query.imageusage;
		if (list) {
			const titles: string[] = [];
			for (const element of list) {
				titles.push(element.title);
			}
			if (titles.length === 0) {
				return [{kind: 'text', text: popupString('No image links found')}];
			}
			return [{kind: 'links', heading: popupString('File links'), links: linkList(titles)}];
		}
		return [{kind: 'text', text: popupString('No image links found')}];
	} catch {
		return [{kind: 'text', text: 'Image links preview generation failed :('}];
	}
};
const APIcategoryPreviewHTML = (_article: Title, download: Dow): PreviewBlock[] => {
	try {
		const jsobj = getJsObj(download.data!);
		const list = jsobj.query.categorymembers;
		const titles: string[] = [];
		for (const element of list) {
			titles.push(element.title);
		}
		if (titles.length === 0) {
			return [{kind: 'text', text: popupString('Empty category')}];
		}
		const block: PreviewBlock = {
			kind: 'links',
			heading: tprintf('Category members (%s shown)', [titles.length]),
			links: linkList(titles),
			...(jsobj.continue && jsobj.continue.cmcontinue ? {suffix: popupString(' and more')} : {}),
		};
		return [block];
	} catch {
		return [{kind: 'text', text: 'Category preview failed :('}];
	}
};
const APIuserInfoPreviewHTML = (_article: Title, download: Dow): PreviewBlock[] => {
	const entries: UserInfoEntry[] = [];
	const pushEntry = (text: string, bold = false, italic = false): void => {
		const entry: UserInfoEntry = {text};
		if (bold) {
			entry.bold = true;
		}
		if (italic) {
			entry.italic = true;
		}
		entries.push(entry);
	};
	let queryobj: ApiUserInfoQuery = {};
	try {
		queryobj = getJsObj(download.data!).query;
	} catch {
		return [{kind: 'text', text: 'Userinfo preview failed :('}];
	}
	const user = queryobj.users?.[0];
	if (user) {
		const {globaluserinfo} = queryobj;
		if (user.invalid === '') {
			pushEntry(popupString('Invalid user'));
		} else if (user.missing === '') {
			pushEntry(popupString('Not a registered username'));
		}
		if (user.blockedby) {
			if (user.blockpartial) {
				pushEntry(popupString('Has blocks'), true);
			} else {
				pushEntry(popupString('BLOCKED'), true);
			}
		}
		if (globaluserinfo && ('locked' in globaluserinfo || 'hidden' in globaluserinfo)) {
			let lockedSulAccountIsAttachedToThis = true;
			for (let i = 0; globaluserinfo.unattached && i < globaluserinfo.unattached.length; i++) {
				if (globaluserinfo.unattached[i]!.wiki === mw.config.get('wgDBname')) {
					lockedSulAccountIsAttachedToThis = false;
					break;
				}
			}
			if (lockedSulAccountIsAttachedToThis) {
				if ('locked' in globaluserinfo) {
					pushEntry(popupString('LOCKED'), true, true);
				}
				if ('hidden' in globaluserinfo) {
					pushEntry(popupString('HIDDEN'), true, true);
				}
			}
		}
		if (getValueOf('popupShowGender') && user.gender) {
			switch (user.gender) {
				case 'male':
					pushEntry(`${popupString('he/him')} · `);
					break;
				case 'female':
					pushEntry(`${popupString('she/her')} · `);
					break;
			}
		}
		if (user.groups) {
			for (const groupName of user.groups) {
				if (!['*', 'user', 'autoconfirmed'].includes(groupName)) {
					// Messages that can be used here:
					// * see [[Special:PrefixIndex/MediaWiki:Group-]]
					// * for more information
					pushEntry(mw.message(`group-${groupName}-member`, user.gender).text());
				}
			}
		}
		if (globaluserinfo && globaluserinfo.groups) {
			for (const groupName of globaluserinfo.groups) {
				pushEntry(mw.message(`group-${groupName}-member`, user.gender).text(), false, true);
			}
		}
		if (user.registration) {
			pushEntry(
				(user.editcount ?? '0') +
					popupString(' edits since: ') +
					formatDateTime(new Date(user.registration), 'date')
			);
		}
	}
	if (queryobj.usercontribs && queryobj.usercontribs.length > 0) {
		pushEntry(popupString('last edit on ') + formatDateTime(new Date(queryobj.usercontribs[0]!.timestamp), 'date'));
	}
	if (queryobj.blocks) {
		pushEntry(popupString('IP user')); // we only request list=blocks for IPs
		for (const block of queryobj.blocks) {
			let rbstr = block.rangestart === block.rangeend ? 'BLOCK' : 'RANGEBLOCK';
			rbstr = Array.isArray(block.restrictions) ? `${rbstr}ED` : `Has ${rbstr.toLowerCase()}s`;
			pushEntry(popupString(rbstr), true);
		}
	}
	// if any element ends with ' · ', merge it with the next element to avoid
	// the comma inserted between list items
	for (let m = 0; m < entries.length - 1; m++) {
		const current = entries[m]!;
		if (current.text.length > 3 && current.text.slice(Math.max(0, current.text.length - 3)) === ' · ') {
			current.text += entries[m + 1]!.text;
			entries.splice(m + 1, 1); // delete element at index m+1
			m--;
		}
	}
	return [{kind: 'userinfo', entries, hrBefore: true}];
};
const APIcontribsPreviewHTML = (article: Title, download: Dow, navpop: Navpopup): PreviewBlock[] => {
	return APIhistoryPreviewHTML(article, download, navpop, true);
};
const APIhistoryPreviewHTML = (
	article: Title,
	download: Dow,
	_navpop?: Navpopup,
	reallyContribs?: boolean
): PreviewBlock[] => {
	try {
		const jsobj = getJsObj(download.data!);
		const edits: ApiRevision[] = reallyContribs ? jsobj.query.usercontribs : anyChild(jsobj.query.pages).revisions;
		const rows = editPreviewTable(article, edits, reallyContribs);
		return [{kind: 'history', rows}];
	} catch {
		return [{kind: 'text', text: 'History preview failed :-('}];
	}
};

export {formatDateTime, loadAPIPreview};
