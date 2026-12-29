// Shared event emitter restored from raw module-58; listeners live in this Map.
const events = new Map();

const emitter = {
  all: events,
  on: function (name, handler) {
    const handlers = events.get(name);
    if (handlers) handlers.push(handler);
    else events.set(name, [handler]);
  },
  off: function (name, handler) {
    const handlers = events.get(name);
    if (handlers) {
      if (handler) handlers.splice(handlers.indexOf(handler) >>> 0, 1);
      else events.set(name, []);
    }
  },
  emit: function (name, value) {
    let handlers = events.get(name);
    if (handlers) handlers.slice().map(function (handler) { handler(value); });
    handlers = events.get('*');
    if (handlers) handlers.slice().map(function (handler) { handler(name, value); });
  },
};

export { emitter };
export default emitter;
