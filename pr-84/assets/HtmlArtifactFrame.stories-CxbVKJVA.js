import{j as b}from"./iframe-yaa_XYBn.js";import{b as v,r as S,H as x}from"./HtmlArtifactFrame-CmxG7G9f.js";import"./preload-helper-PPVm8Dsz.js";const T=15e3,k=360;function o(t){const r=document.createElement("iframe");r.setAttribute("sandbox","allow-scripts"),r.style.cssText=`position:fixed;left:0;top:0;width:${k}px;height:720px;border:0;pointer-events:none`,r.srcdoc=v(t,{check:!0});let l=()=>{},h,w=!1;const E=new Promise((f,C)=>{l=u=>{const y=r.contentWindow;if(!y||u.origin!=="null"||u.source!==y)return;const g=S(u.data);g?.type==="report"&&(w=!0),g?.type==="check"&&f({...g.report,reported:w})},window.addEventListener("message",l),h=setTimeout(()=>C(new Error("HTML の教材の検査が時間内に終わりませんでした")),T)});return document.body.append(r),E.finally(()=>{clearTimeout(h),window.removeEventListener("message",l),r.remove()})}const{expect:e,fn:q,waitFor:R}=__STORYBOOK_MODULE_TEST__,P=`<!DOCTYPE html>
<html lang="ja">
<head><meta charset="UTF-8"><title>二分探索</title>
<style>body{font-family:sans-serif;margin:16px}button{margin-right:8px}</style></head>
<body>
<h1>二分探索クイズ</h1>
<p>配列 [1, 3, 5, 7, 9] で 7 を探すとき、最初に比べる値は？</p>
<div id="choices"><button data-v="5">5</button><button data-v="1">1</button><button data-v="9">9</button></div>
<p id="feedback"></p>
<script>
document.querySelectorAll('#choices button').forEach((button) => button.addEventListener('click', () => {
  const ok = button.dataset.v === '5';
  document.getElementById('feedback').textContent = ok ? '正解！真ん中の 5 と比べます' : 'ちがいます';
  document.querySelectorAll('#choices button').forEach((b) => { b.disabled = true; });
  quri.report({ completed: true, score: ok ? 1 : 0, maxScore: 1 });
}));
<\/script>
</body>
</html>`,j={title:"Features/html-artifacts/HtmlArtifactFrame",component:x,args:{html:P,title:"二分探索",onReport:q()},render:t=>b.jsx("div",{className:"h-[360px] w-[480px] border border-border",children:b.jsx(x,{...t})})},a={},n={args:{html:"<p>読み終えました</p><script>quri.report({ completed: true, score: 3, maxScore: 3 })<\/script>"},play:async({args:t})=>{await R(()=>e(t.onReport).toHaveBeenCalledWith({completed:!0,score:3,maxScore:3}))}},s={play:async()=>{const t=await o(`<!DOCTYPE html><html><body>
<img src="https://example.com/x.png">
<button onclick="doesNotExist()">押す</button>
<script>
try { parent.document.title } catch (e) { setTimeout(() => { throw new Error('parent: ' + e.name) }) }
try { localStorage.length } catch (e) { setTimeout(() => { throw new Error('storage: ' + e.name) }) }
fetch('https://example.com/?typed=secret')
<\/script>
</body></html>`);await e(t.blocked).toEqual(["img-src https://example.com/x.png","connect-src https://example.com/?typed=secret"]),await e(t.errors).toEqual(e.arrayContaining([e.stringContaining("doesNotExist is not defined (line 3)"),e.stringContaining("parent: SecurityError"),e.stringContaining("storage: SecurityError"),e.stringContaining("Failed to fetch")]))}},c={play:async()=>{const t=await o(`<svg width="40" height="40">
<g role="button" onclick="quri.report({ completed: true })"><rect width="40" height="40"/></g>
</svg>`);await e(t.errors).toEqual([]),await e(t.reported).toBe(!0)}},i={play:async()=>{const t=await o(`<button id="b">押す</button>
<script>document.getElementById('b').click = () => { throw new Error('押せない') }<\/script>`);await e(t.errors).toEqual([e.stringContaining("押せない")]),await e(t.textLength).toBe(2)}},p={play:async()=>{const t=await o("<p>途中</p><script>quri.report({ score: 3 }); quri.report(undefined)<\/script>");await e(t.reported).toBe(!1)}},d={play:async()=>{const t=await o(`<p>送る</p><script>
const servers = [{ urls: 'stun:127.0.0.1:9' }, { urls: ['turn:127.0.0.1:9?transport=tcp'], username: 'typed', credential: 'x' }];
for (const name of ['RTCPeerConnection', 'webkitRTCPeerConnection']) {
  try { new window[name]({ iceServers: servers }).createDataChannel('x') } catch (e) { setTimeout(() => { throw new Error(name + ': ' + e.name) }) }
}
<\/script>`);await e(t.blocked).toEqual(["webrtc stun:127.0.0.1:9 turn:127.0.0.1:9?transport=tcp"]),await e(t.errors).toEqual([e.stringContaining("RTCPeerConnection: SecurityError"),e.stringContaining("webkitRTCPeerConnection: SecurityError")])}},m={play:async()=>{const t="try{new RTCPeerConnection({iceServers:[{urls:'stun:127.0.0.1:9'}]});parent.postMessage('made','*')}catch(e){parent.postMessage('failed','*')}",r=await o(`<p>送る</p><script>
addEventListener('message', (event) => { if (typeof event.data === 'string') setTimeout(() => { throw new Error('child ran: ' + event.data) }) });
const late = document.createElement('iframe'); late.src = "javascript:${t}"; document.body.appendChild(late);
<\/script><iframe src="javascript:${t}"></iframe><button onclick="quri.report({ completed: true })">終える</button>`);await e(r.errors).toEqual([]),await e(r.blocked).toEqual([e.stringContaining("script-src-elem")]),await e(r.reported).toBe(!0)}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source},description:{story:"AI が作った小さなクイズを、アプリから切り離した枠で動かす",...a.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    html: '<p>読み終えました</p><script>quri.report({ completed: true, score: 3, maxScore: 3 })<\/script>'
  },
  play: async ({
    args
  }) => {
    await waitFor(() => expect(args.onReport).toHaveBeenCalledWith({
      completed: true,
      score: 3,
      maxScore: 3
    }));
  }
}`,...n.parameters?.docs?.source},description:{story:"教材が quri.report で知らせた結果は、形を確かめてから欄の持ち主に渡る",...n.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async () => {
    // sandbox と CSP は jsdom では効かないので、実際のブラウザで表示と同じ囲いの検査を確かめる
    const report = await checkHtmlArtifact(\`<!DOCTYPE html><html><body>
<img src="https://example.com/x.png">
<button onclick="doesNotExist()">押す</button>
<script>
try { parent.document.title } catch (e) { setTimeout(() => { throw new Error('parent: ' + e.name) }) }
try { localStorage.length } catch (e) { setTimeout(() => { throw new Error('storage: ' + e.name) }) }
fetch('https://example.com/?typed=secret')
<\/script>
</body></html>\`);
    await expect(report.blocked).toEqual(['img-src https://example.com/x.png', 'connect-src https://example.com/?typed=secret']);
    await expect(report.errors).toEqual(expect.arrayContaining([expect.stringContaining('doesNotExist is not defined (line 3)'), expect.stringContaining('parent: SecurityError'), expect.stringContaining('storage: SecurityError'), expect.stringContaining('Failed to fetch')]));
  }
}`,...s.parameters?.docs?.source},description:{story:"!manifest",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const report = await checkHtmlArtifact(\`<svg width="40" height="40">
<g role="button" onclick="quri.report({ completed: true })"><rect width="40" height="40"/></g>
</svg>\`);
    await expect(report.errors).toEqual([]);
    await expect(report.reported).toBe(true);
  }
}`,...c.parameters?.docs?.source},description:{story:"図の中の SVG のボタン（click を持たない要素）も押して、検査の結果を返す",...c.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const report = await checkHtmlArtifact(\`<button id="b">押す</button>
<script>document.getElementById('b').click = () => { throw new Error('押せない') }<\/script>\`);
    await expect(report.errors).toEqual([expect.stringContaining('押せない')]);
    await expect(report.textLength).toBe(2);
  }
}`,...i.parameters?.docs?.source},description:{story:"押す途中で思わぬ例外が起きても、検査は時間切れにならず、例外を結果に入れて返す",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const report = await checkHtmlArtifact('<p>途中</p><script>quri.report({ score: 3 }); quri.report(undefined)<\/script>');
    await expect(report.reported).toBe(false);
  }
}`,...p.parameters?.docs?.source},description:{story:"約束の形でない quri.report は、表示の側と同じく知らせたことにしない",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async () => {
    // CSP は WebRTC を止めないので、STUN / TURN へつなごうとしたことを、止めた読み込みと同じ欄で AI に返すかを実際のブラウザで確かめる
    const report = await checkHtmlArtifact(\`<p>送る</p><script>
const servers = [{ urls: 'stun:127.0.0.1:9' }, { urls: ['turn:127.0.0.1:9?transport=tcp'], username: 'typed', credential: 'x' }];
for (const name of ['RTCPeerConnection', 'webkitRTCPeerConnection']) {
  try { new window[name]({ iceServers: servers }).createDataChannel('x') } catch (e) { setTimeout(() => { throw new Error(name + ': ' + e.name) }) }
}
<\/script>\`);
    await expect(report.blocked).toEqual(['webrtc stun:127.0.0.1:9 turn:127.0.0.1:9?transport=tcp']);
    await expect(report.errors).toEqual([expect.stringContaining('RTCPeerConnection: SecurityError'), expect.stringContaining('webkitRTCPeerConnection: SecurityError')]);
  }
}`,...d.parameters?.docs?.source},description:{story:"!manifest",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async () => {
    // javascript: の URL の子の枠は、メインプロセスが WebRTC を消すより先に動くので、CSP でスクリプトごと止まるかを実際のブラウザで確かめる
    const child = \`try{new RTCPeerConnection({iceServers:[{urls:'stun:127.0.0.1:9'}]});parent.postMessage('made','*')}catch(e){parent.postMessage('failed','*')}\`;
    const report = await checkHtmlArtifact(\`<p>送る</p><script>
addEventListener('message', (event) => { if (typeof event.data === 'string') setTimeout(() => { throw new Error('child ran: ' + event.data) }) });
const late = document.createElement('iframe'); late.src = "javascript:\${child}"; document.body.appendChild(late);
<\/script><iframe src="javascript:\${child}"></iframe><button onclick="quri.report({ completed: true })">終える</button>\`);
    await expect(report.errors).toEqual([]);
    await expect(report.blocked).toEqual([expect.stringContaining('script-src-elem')]);
    await expect(report.reported).toBe(true);
  }
}`,...m.parameters?.docs?.source}}};const L=["クイズ","結果を知らせる教材","外へ届かない検査","SVGのボタンも押す検査","押す途中で止まっても返す検査","約束の形でない結果の検査","WebRTCを使う教材の検査","javascriptのURLの枠を動かさない検査"];export{c as SVGのボタンも押す検査,d as WebRTCを使う教材の検査,L as __namedExportsOrder,j as default,m as javascriptのURLの枠を動かさない検査,a as クイズ,s as 外へ届かない検査,i as 押す途中で止まっても返す検査,p as 約束の形でない結果の検査,n as 結果を知らせる教材};
