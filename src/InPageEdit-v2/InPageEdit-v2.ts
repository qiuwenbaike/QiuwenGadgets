import './InPageEdit-v2.less';
import {getBody} from 'ext.gadget.Util';

void getBody().then(function inPageEditLoader(): void {
	const {wgNamespaceNumber} = mw.config.get();

	// Special pages (namespace -1) are read-only lists: InPageEdit cannot edit them, but injecting it
	// would pull CodeMirror, Codex and Vue (several MB) and decorate every link on the page.
	if (wgNamespaceNumber < 0) {
		return;
	}

	// InPageEdit v2
	mw.loader.load(
		'https://gitcdn.qiuwen.net.cn/InterfaceAdmin/inpageedit-v2/raw/commit/0a86a79d/dist/InPageEdit.min.js'
	);
});
