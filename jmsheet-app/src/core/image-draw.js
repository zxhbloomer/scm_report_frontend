function fitImage({ container, image, size }) {
  const factor = {
    cover: (width, height) => Math.max(width, height),
    contain: (width, height) => Math.min(width, height),
  }[size](container.width / image.width, container.height / image.height);
  return { width: image.width * factor, height: image.height * factor };
}

export function drawImage(options) {
  const { ctx, img, boxH, boxW, imgWidth, imgHeight, targetLeft, targetTop, imgSize } = options;
  const drawContained = () => {
    const fitted = fitImage({
      container: { width: boxW, height: boxH },
      image: { width: imgWidth, height: imgHeight },
      size: 'contain',
    });
    const width = fitted.width;
    const height = fitted.height;
    const x = (width < boxW ? (boxW - width) / 2 : 0) + targetLeft;
    const y = (height < boxH ? (boxH - height) / 2 : 0) + targetTop;
    ctx.save();
    ctx.rect(targetLeft, targetTop, boxW, boxH);
    ctx.clip();
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight, x, y, width, height);
    ctx.restore();
  };

  switch (imgSize) {
    case 0: {
      const fitted = fitImage({
        container: { width: boxW, height: boxH },
        image: { width: imgWidth, height: imgHeight },
        size: 'cover',
      });
      ctx.save();
      ctx.rect(targetLeft, targetTop, boxW, boxH);
      ctx.clip();
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, targetLeft, targetTop, fitted.width, fitted.height);
      ctx.restore();
      break;
    }
    case 1: {
      const fitted = fitImage({
        container: { width: boxW, height: boxH },
        image: { width: imgWidth, height: imgHeight },
        size: 'contain',
      });
      ctx.save();
      ctx.rect(targetLeft, targetTop, boxW, boxH);
      ctx.clip();
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, targetLeft, targetTop, fitted.width, fitted.height);
      ctx.restore();
      break;
    }
    case 2: {
      const width = boxW;
      const height = width / (imgWidth / imgHeight);
      ctx.save();
      ctx.rect(targetLeft, targetTop, boxW, boxH);
      ctx.clip();
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, targetLeft, targetTop + (boxH - height) / 2, width, height);
      ctx.restore();
      break;
    }
    case 3: {
      const height = boxH;
      const width = height * (imgWidth / imgHeight);
      ctx.save();
      ctx.rect(targetLeft, targetTop, boxW, boxH);
      ctx.clip();
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, targetLeft + (boxW - width) / 2, targetTop, width, height);
      ctx.restore();
      break;
    }
    case 4:
    default:
      drawContained();
      break;
    case 5:
      ctx.save();
      ctx.rect(targetLeft, targetTop, boxW, boxH);
      ctx.clip();
      ctx.drawImage(img, 0, 0, imgWidth, imgHeight, targetLeft, targetTop, boxW, boxH);
      ctx.restore();
  }
}

export default drawImage;
