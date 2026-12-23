import katex from 'katex';
import { defineMdastPlugin } from 'satteri';

// Satteri only parses math; it renders nothing useful by itself. KaTeX turns it
// into MathML at build time, so no stylesheet, font or script reaches the browser.
const render = (value, displayMode) => ({
  type: 'html',
  value: katex.renderToString(value, { displayMode, output: 'mathml', throwOnError: true }),
});

export const mathPlugin = defineMdastPlugin({
  name: 'katex-mathml',
  math: (node) => render(node.value, true),
  inlineMath: (node) => render(node.value, false),
});
