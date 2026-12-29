export function drawBackground(options) {
  let { renderImgW, renderImgH } = options;
  const { ctx, boxW, boxH, imgSrc, bgRepeat } = options;
  return new Promise(function (resolve) {
    let naturalW;
    let naturalH;
    let rows;
    let cols;
    let tileW;
    let tileH;
    const image = new Image();
    image.crossOrigin = 'Anonymous';
    image.src = imgSrc;
    image.onload = function () {
      naturalW = image.width;
      naturalH = image.height;
      if (renderImgW) {
        if (renderImgW < 2) renderImgW = 2;
        tileW = renderImgW;
      } else {
        tileW = naturalW;
      }
      if (renderImgH) {
        if (renderImgH < 2) renderImgH = 2;
        tileH = renderImgH;
      } else {
        tileH = naturalW;
      }
      rows = Math.ceil(boxW / tileW);
      cols = Math.ceil(boxH / tileH);
      switch (bgRepeat) {
        case 'repeat':
          drawTiles();
          break;
        case 'repeat-y':
          drawVertical();
          break;
        case 'repeat-x':
          drawHorizontal();
          break;
        default:
          drawOnce();
      }
    };
    image.addEventListener('error', function () {
      resolve();
    });
    function drawTiles() {
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          ctx.drawImage(image, 0, 0, naturalW, naturalH, row * tileW, col * tileH, tileW, tileH);
        }
      }
      resolve();
    }
    function drawVertical() {
      for (let col = 0; col < cols; col += 1) {
        ctx.drawImage(image, 0, 0, naturalW, naturalH, 0, col * tileH, tileW, tileH);
      }
      resolve();
    }
    function drawHorizontal() {
      for (let row = 0; row < rows; row += 1) {
        ctx.drawImage(image, 0, 0, naturalW, naturalH, row * tileW, 0, tileW, tileH);
      }
      resolve();
    }
    function drawOnce() {
      ctx.drawImage(image, 0, 0, naturalW, naturalH, 0, 0, tileW, tileH);
      resolve();
    }
  });
}

export default drawBackground;
