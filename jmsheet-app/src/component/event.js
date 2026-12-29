/* global window */

export function bind(target, name, handler) {
  target.addEventListener(name, handler);
}

export function unbind(target, name, handler) {
  target.removeEventListener(name, handler);
}

export function unbindClickoutside(element) {
  if (element.xclickoutside) {
    unbind(window.document.body, 'click', element.xclickoutside);
    delete element.xclickoutside;
  }
}

// Left button: mousedown → mouseup → click. Right button: mousedown → contextmenu → mouseup.
export function bindClickoutside(element, callback) {
  element.xclickoutside = (event) => {
    // Ignore double clicks and clicks inside the element.
    if (event.detail === 2 || element.contains(event.target)) return;
    if (callback) callback(element);
    else {
      element.hide();
      unbindClickoutside(element);
    }
  };
  bind(window.document.body, 'click', element.xclickoutside);
}

export function mouseMoveUp(target, moveHandler, upHandler) {
  bind(target, 'mousemove', moveHandler);
  target.xEvtUp = (event) => {
    unbind(target, 'mousemove', moveHandler);
    unbind(target, 'mouseup', target.xEvtUp);
    upHandler(event);
  };
  bind(target, 'mouseup', target.xEvtUp);
}

export function calTouchDirection(spanX, spanY, event, callback) {
  if (Math.abs(spanX) > Math.abs(spanY)) {
    const direction = spanX > 0 ? 'right' : 'left';
    callback(direction, spanX, event);
  } else {
    const direction = spanY > 0 ? 'down' : 'up';
    callback(direction, spanY, event);
  }
}

export function bindTouch(target, { move, end }) {
  let startX = 0;
  let startY = 0;
  bind(target, 'touchstart', (event) => {
    const { pageX, pageY } = event.touches[0];
    startX = pageX;
    startY = pageY;
  });
  bind(target, 'touchmove', (event) => {
    if (!move) return;
    const { pageX, pageY } = event.changedTouches[0];
    const spanX = pageX - startX;
    const spanY = pageY - startY;
    if (Math.abs(spanX) > 10 || Math.abs(spanY) > 10) {
      calTouchDirection(spanX, spanY, event, move);
      startX = pageX;
      startY = pageY;
    }
    event.preventDefault();
  });
  bind(target, 'touchend', (event) => {
    if (!end) return;
    const { pageX, pageY } = event.changedTouches[0];
    const spanX = pageX - startX;
    const spanY = pageY - startY;
    calTouchDirection(spanX, spanY, event, end);
  });
}

export function createEventEmitter() {
  const listeners = new Map();

  function on(eventName, callback) {
    const push = () => {
      const currentListener = listeners.get(eventName);
      return (Array.isArray(currentListener) && currentListener.push(callback)) || false;
    };
    const create = () => listeners.set(eventName, [].concat(callback));
    return (listeners.has(eventName) && push()) || create();
  }

  function fire(eventName, args) {
    const execute = () => {
      const currentListener = listeners.get(eventName);
      for (const callback of currentListener) callback.call(null, ...args);
    };
    return listeners.has(eventName) && execute();
  }

  function removeListener(eventName, callback) {
    const remove = () => {
      const currentListener = listeners.get(eventName);
      const index = currentListener.indexOf(callback);
      return (
        index >= 0 &&
        currentListener.splice(index, 1) &&
        listeners.get(eventName).length === 0 &&
        listeners.delete(eventName)
      );
    };
    return listeners.has(eventName) && remove();
  }

  function once(eventName, callback) {
    const executeCallback = (...args) => {
      callback.call(null, ...args);
      removeListener(eventName, executeCallback);
    };
    return on(eventName, executeCallback);
  }

  function removeAllListeners() {
    listeners.clear();
  }

  return {
    get current() {
      return listeners;
    },
    on,
    once,
    fire,
    removeListener,
    removeAllListeners,
  };
}
