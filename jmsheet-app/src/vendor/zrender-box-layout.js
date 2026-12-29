// 原始 vendor 对象的语义 ES 模块表示；对象与函数实现按原件保留。
const exported = {
    getBoxLayoutParams: function() {
        return {
            left: this.get("left"),
            top: this.get("top"),
            right: this.get("right"),
            bottom: this.get("bottom"),
            width: this.get("width"),
            height: this.get("height")
        };
    }
};

export default exported;
