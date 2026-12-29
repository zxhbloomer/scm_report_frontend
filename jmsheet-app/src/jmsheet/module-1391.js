import SvgIcon from '../jmsheet/module-17.js';
import SvgSprite from '../jmsheet/module-18.js';

const iconDefinition = {
    id: "sheet-svg-icon-next",
    use: "sheet-svg-icon-next-usage",
    viewBox: "0 0 1024 1024",
    content: "<symbol class=\"icon\" viewBox=\"0 0 1024 1024\" xmlns=\"http://www.w3.org/2000/svg\" id=\"sheet-svg-icon-next\"><path d=\"M658.56 557.392L322.536 221.384l45.248-45.256 336.016 336.008z\" /><path d=\"M704.088 512.2L364.12 852.16l-45.256-45.248 339.976-339.976z\" /></symbol>"
};

const icon = new SvgIcon(iconDefinition);
SvgSprite.add(icon);

export default icon;
