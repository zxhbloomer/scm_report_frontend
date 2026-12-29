// Creates a webpack-compatible context lookup backed by explicit native registry data.
// Loaders stay lazy to preserve the original module evaluation order.
export default function createContext(entries, loaders, id) {
  const ids = Object.assign({}, entries);

  function a(request) {
    if (!Object.prototype.hasOwnProperty.call(ids, request)) {
      const error = new Error(`Cannot find module '${request}'`);
      error.code = 'MODULE_NOT_FOUND';
      throw error;
    }
    return ids[request];
  }

  function r(request) {
    const resolved = a(request);
    return loaders[resolved]();
  }

  r.keys = function () {
    return Object.keys(ids);
  };
  r.resolve = a;
  r.id = id;
  return r;
}
