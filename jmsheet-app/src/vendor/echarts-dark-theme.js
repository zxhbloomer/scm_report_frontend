var n = "#eee", i = function() {
    return {
        axisLine: {
            lineStyle: {
                color: n
            }
        },
        axisTick: {
            lineStyle: {
                color: n
            }
        },
        axisLabel: {
            textStyle: {
                color: n
            }
        },
        splitLine: {
            lineStyle: {
                type: "dashed",
                color: "#aaa"
            }
        },
        splitArea: {
            areaStyle: {
                color: n
            }
        }
    };
}, r = [
    "#dd6b66",
    "#759aa0",
    "#e69d87",
    "#8dc1a9",
    "#ea7e53",
    "#eedd78",
    "#73a373",
    "#73b9bc",
    "#7289ab",
    "#91ca8c",
    "#f49f42"
], a = {
    color: r,
    backgroundColor: "#333",
    tooltip: {
        axisPointer: {
            lineStyle: {
                color: n
            },
            crossStyle: {
                color: n
            },
            label: {
                color: "#000"
            }
        }
    },
    legend: {
        textStyle: {
            color: n
        }
    },
    textStyle: {
        color: n
    },
    title: {
        textStyle: {
            color: n
        }
    },
    toolbox: {
        iconStyle: {
            normal: {
                borderColor: n
            }
        }
    },
    dataZoom: {
        textStyle: {
            color: n
        }
    },
    visualMap: {
        textStyle: {
            color: n
        }
    },
    timeline: {
        lineStyle: {
            color: n
        },
        itemStyle: {
            normal: {
                color: r[1]
            }
        },
        label: {
            normal: {
                textStyle: {
                    color: n
                }
            }
        },
        controlStyle: {
            normal: {
                color: n,
                borderColor: n
            }
        }
    },
    timeAxis: i(),
    logAxis: i(),
    valueAxis: i(),
    categoryAxis: i(),
    line: {
        symbol: "circle"
    },
    graph: {
        color: r
    },
    gauge: {
        title: {
            textStyle: {
                color: n
            }
        }
    },
    candlestick: {
        itemStyle: {
            normal: {
                color: "#FD1050",
                color0: "#0CF49B",
                borderColor: "#FD1050",
                borderColor0: "#0CF49B"
            }
        }
    }
};
a.categoryAxis.splitLine.show = !1;
var o = a;
export default  o;
