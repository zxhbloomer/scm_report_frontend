import SvgIcon from '../jmsheet/module-17.js';
import SvgSprite from '../jmsheet/module-18.js';

const iconDefinition = {
    id: "sheet-svg-icon-prev",
    use: "sheet-svg-icon-prev-usage",
    viewBox: "0 0 1024 1024",
    content: "<symbol class=\"icon\" viewBox=\"0 0 1024 1024\" xmlns=\"http://www.w3.org/2000/svg\" id=\"sheet-svg-icon-prev\"><path d=\"M319.64 512.016l336.016-336.008 45.248 45.248L364.896 557.28z\" /><path d=\"M365.216 466.464l339.976 339.968-45.256 45.256-339.976-339.976z\" /></symbol>"
};

const icon = new SvgIcon(iconDefinition);
SvgSprite.add(icon);

export default icon;
