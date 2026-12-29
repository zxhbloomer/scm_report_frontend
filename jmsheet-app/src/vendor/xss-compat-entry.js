import * as filterCore from './xss-filter-xss.js';
import * as tagParser from './xss-html-tag-parser.js';
import FilterXSS from './xss-filter-wrapper.js';

// Compatibility entry for the XSS filter: exposes the callable default plus
// the same helper properties and browser/worker global binding as the legacy bundle.
function filterXSS(html, options) {
    return new FilterXSS(options).process(html);
}
Object.assign(filterXSS, filterCore, tagParser);
filterXSS.filterXSS = filterXSS;
filterXSS.FilterXSS = FilterXSS;

if (typeof window !== 'undefined') window.filterXSS = filterXSS;
if (typeof self !== 'undefined' && typeof DedicatedWorkerGlobalScope !== 'undefined' && self instanceof DedicatedWorkerGlobalScope) {
    self.filterXSS = filterXSS;
}

export { filterXSS, FilterXSS };
export default filterXSS;
