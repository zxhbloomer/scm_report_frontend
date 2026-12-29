// 原生路径坐标变换：按 PathProxy 命令原位改写坐标，保留旧实现的数值顺序。
import PathProxy from "./zrender-path-proxy.js";
import { applyTransform } from "./zrender-vector2.js";

const CMD = PathProxy.CMD;
const scratch = [[], [], []];
const sqrt = Math.sqrt;
const atan2 = Math.atan2;

export default function transformPath(path, transform) {
    const data = path.data;
    let point;
    for (let readIndex = 0; readIndex < data.length;) {
        const command = data[readIndex++];
        let writeIndex = readIndex;
        let coordinatePairs = 0;
        switch (command) {
            case CMD.M:
            case CMD.L:
                coordinatePairs = 1;
                break;
            case CMD.C:
                coordinatePairs = 3;
                break;
            case CMD.Q:
                coordinatePairs = 2;
                break;
            case CMD.A: {
                const tx = transform[4];
                const ty = transform[5];
                const sx = sqrt(transform[0] * transform[0] + transform[1] * transform[1]);
                const sy = sqrt(transform[2] * transform[2] + transform[3] * transform[3]);
                const rotation = atan2(-transform[1] / sy, transform[0] / sx);
                data[readIndex] *= sx;
                data[readIndex++] += tx;
                data[readIndex] *= sy;
                data[readIndex++] += ty;
                data[readIndex++] *= sx;
                data[readIndex++] *= sy;
                data[readIndex++] += rotation;
                data[readIndex++] += rotation;
                writeIndex = readIndex += 2;
                break;
            }
            case CMD.R:
                // 旧实现中的暂存点在矩形分支读取前尚未赋值；保留同一失败边界，不擅改语义。
                point[0] = data[readIndex++];
                point[1] = data[readIndex++];
                applyTransform(point, point, transform);
                data[writeIndex++] = point[0];
                data[writeIndex++] = point[1];
                point[0] += data[readIndex++];
                point[1] += data[readIndex++];
                applyTransform(point, point, transform);
                data[writeIndex++] = point[0];
                data[writeIndex++] = point[1];
        }
        for (let pair = 0; pair < coordinatePairs; pair++) {
            point = scratch[pair];
            point[0] = data[readIndex++];
            point[1] = data[readIndex++];
            applyTransform(point, point, transform);
            data[writeIndex++] = point[0];
            data[writeIndex++] = point[1];
        }
    }
}
