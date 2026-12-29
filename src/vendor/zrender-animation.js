// 原生动画调度器：复用原生 Dispatcher、raf 与 Animator，保持旧时间轴及暂停语义。
import { indexOf, mixin } from "./zrender-util.js";
import { Dispatcher } from "./zrender-event-dispatcher.js";
import requestAnimationFrame from "./zrender-request-animation-frame.js";
import Animator from "./echarts-animator.js";

function Animation(options) {
    options = options || {};
    this.stage = options.stage || {};
    this.onframe = options.onframe || function () {};
    this._clips = [];
    this._running = false;
    this._paused = false;
    Dispatcher.call(this);
}

Animation.prototype = {
    constructor: Animation,
    addClip(clip) {
        this._clips.push(clip);
    },
    addAnimator(animator) {
        animator.animation = this;
        const clips = animator.getClips();
        for (let i = 0; i < clips.length; i++) this.addClip(clips[i]);
    },
    removeClip(clip) {
        const index = indexOf(this._clips, clip);
        if (index >= 0) this._clips.splice(index, 1);
    },
    removeAnimator(animator) {
        const clips = animator.getClips();
        for (let i = 0; i < clips.length; i++) this.removeClip(clips[i]);
        animator.animation = null;
    },
    _update() {
        const time = new Date().getTime() - this._pausedTime;
        const delta = time - this._time;
        const clips = this._clips;
        let length = clips.length;
        const finished = [];
        const activeAnimators = [];
        let i;
        for (i = 0; i < length; i++) {
            const clip = clips[i];
            const result = clip.step(time, delta);
            if (result) {
                finished.push(result);
                activeAnimators.push(clip);
            }
        }
        for (i = 0; i < length;) {
            if (clips[i]._needsRemove) {
                clips[i] = clips[length - 1];
                clips.pop();
                length--;
            } else {
                i++;
            }
        }
        for (i = 0; i < finished.length; i++) activeAnimators[i].fire(finished[i]);
        this._time = time;
        this.onframe(delta);
        this.trigger("frame", delta);
        if (this.stage.update) this.stage.update();
    },
    _startLoop() {
        const self = this;
        this._running = true;
        requestAnimationFrame(function tick() {
            if (!self._running) return;
            requestAnimationFrame(tick);
            if (!self._paused) self._update();
        });
    },
    start() {
        this._time = new Date().getTime();
        this._pausedTime = 0;
        this._startLoop();
    },
    stop() {
        this._running = false;
    },
    pause() {
        if (!this._paused) {
            this._pauseStart = new Date().getTime();
            this._paused = true;
        }
    },
    resume() {
        if (this._paused) {
            this._pausedTime += new Date().getTime() - this._pauseStart;
            this._paused = false;
        }
    },
    clear() {
        this._clips = [];
    },
    isFinished() {
        return !this._clips.length;
    },
    animate(target, options) {
        options = options || {};
        const animator = new Animator(target, options.loop, options.getter, options.setter);
        this.addAnimator(animator);
        return animator;
    }
};

mixin(Animation, Dispatcher);

export { Animation };
export default Animation;
