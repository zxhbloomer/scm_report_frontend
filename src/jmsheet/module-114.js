'use strict';
const exported = require('../vendor/zrender-event-dispatcher.js');
module.exports = {
    Dispatcher: exported.Dispatcher,
    clientToLocal: exported.clientToLocal,
    getNativeEvent: exported.getNativeEvent,
    normalizeEvent: exported.normalizeEvent,
    addEventListener: exported.addEventListener,
    removeEventListener: exported.removeEventListener,
    stop: exported.stop,
    isMiddleOrRightButtonOnMouseUpDown: exported.isMiddleOrRightButtonOnMouseUpDown,
    notLeftMouse: exported.notLeftMouse
};
