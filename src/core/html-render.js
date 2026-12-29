import { createElement } from '../component/element.js';

export const delayedTasks = [];

function isDecodable(value) {
  try {
    return decodeURIComponent(value), true;
  } catch (error) {
    return false;
  }
}

export function renderHtml(content, width, height) {
  const container = createElement('p').attr(
    'style',
    'margin:0;padding:0;height:' + (height - 1) + 'px;width:' + (width - 1) + 'px;',
  );
  delayedTasks.push(function () {
    const iframe = window.document.createElement('iframe');
    iframe.src = new Date().getTime();
    iframe.style = 'border: 0px;overflow: auto;width:' + width + 'px;height:' + height + 'px;';
    container.el.appendChild(iframe);
    iframe.doc = null;
    iframe.onload = function () {
      console.log('oniframeloadok');
    };
    iframe.doc = iframe.contentDocument
      ? iframe.contentDocument
      : iframe.contentWindow
        ? iframe.contentWindow.document
        : iframe.document;
    iframe.doc.open();
    const prefix = '<html>\n                     <head>\n                       <title></title>\n                       <style>\n                       *{margin:0;padding:0;}\n                       img,video,iframe,audio{display:none;}\n                       </style>\n                     </head>\n                    <body style="margin:0;overflow:hidden;">\n                    ';
    const suffix = '\n                    </body>\n                </html>';
    const html = prefix + (isDecodable(content) ? decodeURIComponent(content) : content) + suffix;
    iframe.doc.write(html);
    iframe.doc.close();
  });
  return container;
}

export default renderHtml;
