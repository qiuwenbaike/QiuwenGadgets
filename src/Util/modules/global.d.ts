type AddEventListenerWithRemover = import('./addEventListenerWithRemover').AddEventListenerWithRemover;
type ChangeOpacityWhenMouseEnterOrLeave =
	import('./changeOpacityWhenMouseEnterOrLeave').ChangeOpacityWhenMouseEnterOrLeave;
type CheckA11yConfirmKey = import('./checkA11yConfirmKey').CheckA11yConfirmKey;
type CheckDependencies = import('./checkDependencies').CheckDependencies;
type Delay = import('./delay').Delay;
type GenerateArray = import('./generateArray').GenerateArray;
type GetBody = import('./getBody').GetBody;
type GetHeadingEditSection = import('./sectionHeading').GetHeadingEditSection;
type GetHeadingId = import('./sectionHeading').GetHeadingId;
type GetLegacyParserParams = import('./actionParse').GetLegacyParserParams;
type GetNearestPrecedingHeading = import('./sectionHeading').GetNearestPrecedingHeading;
type InitMwApi = import('./initMwApi').InitMwApi;
type ClassMwUri = import('./mwUri').ClassMwUri;
type ScrollTop = import('./scrollTop').ScrollTop;
type UserIsInGroup = import('./userIsInGroup').UserIsInGroup;
type UniqueArray = import('./uniqueArray').UniqueArray;
type UnwrapSections = import('./unwrapSections').UnwrapSections;

declare module 'ext.gadget.Util' {
	export const addEventListenerWithRemover: AddEventListenerWithRemover;
	export const changeOpacityWhenMouseEnterOrLeave: ChangeOpacityWhenMouseEnterOrLeave;
	export const checkA11yConfirmKey: CheckA11yConfirmKey;
	export const checkDependencies: CheckDependencies;
	export const delay: Delay;
	export const generateArray: GenerateArray;
	export const getBody: GetBody;
	export const getHeadingEditSection: GetHeadingEditSection;
	export const getHeadingId: GetHeadingId;
	export const getLegacyParserParams: GetLegacyParserParams;
	export const getNearestPrecedingHeading: GetNearestPrecedingHeading;
	export const initMwApi: InitMwApi;
	export const MwUri: ClassMwUri;
	export const scrollTop: ScrollTop;
	export const userIsInGroup: UserIsInGroup;
	export const uniqueArray: UniqueArray;
	export const unwrapSections: UnwrapSections;
}
