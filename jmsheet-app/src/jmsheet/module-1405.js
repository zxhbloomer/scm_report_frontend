import SvgIcon from '../jmsheet/module-17.js';
import SvgSprite from '../jmsheet/module-18.js';

const iconDefinition = {
    id: "sheet-svg-icon-rightMenu-fixed-tail",
    use: "sheet-svg-icon-rightMenu-fixed-tail-usage",
    viewBox: "0 0 1024 1024",
    content: "<symbol class=\"icon\" viewBox=\"0 0 1024 1024\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" id=\"sheet-svg-icon-rightMenu-fixed-tail\"><path d=\"M1000.00256 1008.64H19.2v-316.8h980.80256V1008.64zM70.4 957.44h878.40256v-214.4H70.4V957.44z\" p-id=\"30010\" /><path d=\"M1000.00256 589.76256H19.2v-578.56h980.80256v578.56z m-929.60256-51.2h878.40256v-476.16H70.4v476.16z\" p-id=\"30011\" /><path d=\"M44.8 274.88256h929.60256v51.2H44.8z\" p-id=\"30012\" /><path d=\"M486.4 36.80256h51.2v527.36H486.4z\" p-id=\"30013\" /></symbol>"
};

const icon = new SvgIcon(iconDefinition);
SvgSprite.add(icon);

export default icon;
