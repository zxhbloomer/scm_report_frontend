import SvgIcon from '../jmsheet/module-17.js';
import SvgSprite from '../jmsheet/module-18.js';

const iconDefinition = {
    id: "sheet-svg-icon-input-text",
    use: "sheet-svg-icon-input-text-usage",
    viewBox: "0 0 1024 1024",
    content: "<symbol class=\"icon\" viewBox=\"0 0 1024 1024\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" id=\"sheet-svg-icon-input-text\"><path d=\"M896 224H128c-35.2 0-64 28.8-64 64v448c0 35.2 28.8 64 64 64h768c35.2 0 64-28.8 64-64V288c0-35.2-28.8-64-64-64z m0 480c0 19.2-12.8 32-32 32H160c-19.2 0-32-12.8-32-32V320c0-19.2 12.8-32 32-32h704c19.2 0 32 12.8 32 32v384z\" fill=\"currentColor\" p-id=\"2894\" /><path d=\"M224 352c-19.2 0-32 12.8-32 32v256c0 16 12.8 32 32 32s32-12.8 32-32V384c0-16-12.8-32-32-32z\" fill=\"currentColor\" p-id=\"2895\" /></symbol>"
};

const icon = new SvgIcon(iconDefinition);
SvgSprite.add(icon);

export default icon;
