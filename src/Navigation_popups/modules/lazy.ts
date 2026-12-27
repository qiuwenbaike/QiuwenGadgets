// 按需加载重型模块（ext.gadget.Navigation_popupsLazy）。
type LazyModule = typeof import('ext.gadget.Navigation_popupsLazy');

let lazyPromise: Promise<LazyModule> | null = null;

const loadLazy = async (): Promise<LazyModule> => {
	const moduleName = 'ext.gadget.Navigation_popupsLazy';
	const require = await mw.loader.using(moduleName);
	return require(moduleName) as LazyModule;
};

const withLazy = async (callback: (api: LazyModule) => void): Promise<void> => {
	try {
		lazyPromise ??= loadLazy();
		callback(await lazyPromise);
	} catch (error) {
		lazyPromise = null;
		errlog(`Failed to load Navigation_popupsLazy: ${String(error)}`);
	}
};

const loadAPIPreview = (...args: Parameters<LazyModule['loadAPIPreview']>): void => {
	void withLazy((api) => {
		api.loadAPIPreview(...args);
	});
};
const loadDiff = (...args: Parameters<LazyModule['loadDiff']>): void => {
	void withLazy((api) => {
		api.loadDiff(...args);
	});
};
const doSelectionPopup = (): void => {
	void withLazy((api) => {
		api.doSelectionPopup();
	});
};
const autoEdit = (): void => {
	void withLazy((api) => {
		api.autoEdit();
	});
};

export {autoEdit, doSelectionPopup, loadAPIPreview, loadDiff, withLazy};
