import './style.css'
import './fonts.css'

const localTargetPageURL = 'http://127.0.0.1:5500/index.html';
const produTargetPageURL = 'https://vishaljaiswal5000.github.io/iframe-poc-child-repo/index.html';
const localURL = 'http://127.0.0.1:5500';
const prodURL = 'https://vishaljaiswal5000.github.io/iframe-poc-child-repo';
const prodOrigin = 'https://vishaljaiswal5000.github.io';

document.querySelector('#app').innerHTML = `
<section>
<h1>Parent page</h1>
<section>
  <iframe id="iframe-viewer" width="100%" height="800px" src="${prodURL}" frameborder="0"></iframe>
</section>
</section>
`


//   // // Option A: link to a font file
//   // const link = doc.createElement('link');
//   // link.rel = 'stylesheet';
//   // link.href = 'https://example.com/fonts/myfont.css';
//   // doc.head.appendChild(link);

//   // // Option B: inline @font-face
//   // const style = doc.createElement('style');
//   // style.textContent = `
//   //   @font-face {
//   //     font-family: 'MyFont';
//   //     src: url('https://example.com/fonts/myfont.woff2') format('woff2');
//   //   }
//   //   body, * { font-family: 'MyFont', sans-serif !important; }
//   // `;
//   // doc.head.appendChild(style);
// });

window.addEventListener("message", (event) => {
  if (event.origin !== prodOrigin) return;
  if (event.data.type === "FORM_SUBMITTED")
  {
    console.log("Received message:");
    console.log(event.data);
  }
});