import { debugMode } from "./zrender-runtime-config.js";
var i = function() {};
1 === debugMode && (i = console.error);
var r = i;
export default r;
