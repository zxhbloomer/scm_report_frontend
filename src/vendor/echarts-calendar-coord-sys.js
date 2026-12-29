export default  function(t) {
    var e = t.getRect(), n = t.getRangeInfo();
    return {
        coordSys: {
            type: "calendar",
            x: e.x,
            y: e.y,
            width: e.width,
            height: e.height,
            cellWidth: t.getCellWidth(),
            cellHeight: t.getCellHeight(),
            rangeInfo: {
                start: n.start,
                end: n.end,
                weeks: n.weeks,
                dayCount: n.allDay
            }
        },
        api: {
            coord: function(e, n) {
                return t.dataToPoint(e, n);
            }
        }
    };
};
