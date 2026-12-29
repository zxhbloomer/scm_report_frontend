"use strict";
module.exports = function(t, e) {
    try {
        1 === arguments.length ? console.error(t) : console.error(t, e);
    } catch (t) {}
};
