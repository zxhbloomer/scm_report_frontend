const TAU = 2 * Math.PI;
export const normalizeRadian = function(t) {
    return (t %= TAU) < 0 && (t += TAU), t;
};
