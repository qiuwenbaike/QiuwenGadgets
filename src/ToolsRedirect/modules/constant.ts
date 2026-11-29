const SUFFIX_APPEND = 0;
const SUFFIX_REPLACE = 1;
const SUFFIX_SETDEFAULT = 2;

const VARIANTS = ['zh-hans', 'zh-hant', 'zh-cn', 'zh-hk', 'zh-mo', 'zh-sg', 'zh-my', 'zh-tw'];

// Interval (in milliseconds) between two sequential redirect creation requests
const CREATE_INTERVAL = 1000;

export {SUFFIX_APPEND, SUFFIX_REPLACE, SUFFIX_SETDEFAULT, VARIANTS, CREATE_INTERVAL};
