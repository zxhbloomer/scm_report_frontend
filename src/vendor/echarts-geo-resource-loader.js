import { each } from './zrender-util.js';
import decodeGeoJSON from './zrender-geo-json-decode.js';
import { makeInner } from './echarts-data-normalization.js';
import registerNanhaiIslands from './echarts-map-nanhai-islands.js';
import fixChinaCoordinates from './echarts-geo-china-coord-fix.js';
import fixWorldCenter from './echarts-geo-world-center-fix.js';
import addTaiwanPolygon from './echarts-geo-taiwan-polygon.js';

const inner = makeInner();

function getBoundingRect(regions) {
    let boundingRect;
    for (let i = 0; i < regions.length; i++) {
        const rect = regions[i].getBoundingRect();
        (boundingRect = boundingRect || rect.clone()).union(rect);
    }
    return boundingRect;
}

export default {
    load(mapHost, mapModel, nameProperty) {
        const cached = inner(mapModel).parsed;
        if (cached) return cached;
        const specialAreas = mapModel.specialAreas || {};
        const geoJSON = mapModel.geoJSON;
        let regions;
        try {
            regions = geoJSON ? decodeGeoJSON(geoJSON, nameProperty) : [];
        } catch (error) {
            throw new Error('Invalid geoJson format\n' + error.message);
        }
        registerNanhaiIslands(mapHost, regions);
        each(regions, region => {
            const name = region.name;
            fixChinaCoordinates(mapHost, region);
            fixWorldCenter(mapHost, region);
            addTaiwanPolygon(mapHost, region);
            const area = specialAreas[name];
            if (area) region.transformTo(area.left, area.top, area.width, area.height);
        });
        return inner(mapModel).parsed = { regions, boundingRect: getBoundingRect(regions) };
    }
};
