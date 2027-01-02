import{r as c,j as h}from"./iframe-yaa_XYBn.js";const a="quri",g=["default-src 'none'",`script-src 'nonce-${a}'`,"script-src-attr 'unsafe-inline'","style-src 'unsafe-inline'","img-src data: blob:","media-src data: blob:","font-src data:","form-action 'none'","base-uri 'none'"].join("; "),v='button, [role="button"], input[type="button"], input[type="submit"]',w='button, [role="button"], input, select, textarea, [contenteditable], summary',k=e=>`
(() => {
  const check = ${e};
  const post = (message) => parent.postMessage({ source: 'quri-artifact', ...message }, '*');
  window.quri = Object.freeze({
    report(result) {
      let plain;
      try { plain = JSON.parse(JSON.stringify(result)); } catch { return; }
      post({ type: 'report', result: plain });
    },
  });
  if (!check) return;
  const errors = [];
  const blocked = [];
  const note = (list, text) => {
    const line = String(text).slice(0, 300);
    if (list.length < 10 && !list.includes(line)) list.push(line);
  };
  const describe = (value) => { try { return String(value); } catch { return typeof value; } };
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  addEventListener('error', (event) => {
    note(errors, event.lineno ? event.message + ' (line ' + event.lineno + ')' : event.message);
  });
  addEventListener('unhandledrejection', (event) => {
    note(errors, 'Unhandled rejection: ' + describe(event.reason));
  });
  document.addEventListener('securitypolicyviolation', (event) => {
    note(blocked, event.effectiveDirective + ' ' + event.blockedURI);
  });
  const refuseWebRTC = function (config) {
    let servers = '';
    try { servers = config.iceServers.flatMap((server) => server?.urls ?? server?.url ?? []).filter((url) => typeof url === 'string' && url).join(' '); } catch {}
    note(blocked, 'webrtc ' + (servers || 'RTCPeerConnection'));
    throw new DOMException('WebRTC is not available in Quri HTML artifacts', 'SecurityError');
  };
  window.RTCPeerConnection = refuseWebRTC;
  window.webkitRTCPeerConnection = refuseWebRTC;
  addEventListener('load', async () => {
    const report = { errors, blocked, textLength: 0, overflowsWidth: false, interactive: 0 };
    try {
      await pause(300);
      report.textLength = document.body ? document.body.innerText.trim().length : 0;
      report.overflowsWidth = document.documentElement.scrollWidth > innerWidth + 1;
      report.interactive = document.querySelectorAll('${w}').length;
      const clicked = new Set();
      for (let i = 0; i < 30; i++) {
        const target = [...document.querySelectorAll('${v}')].find(
          (element) => !clicked.has(element) && !element.disabled
        );
        if (!target) break;
        clicked.add(target);
        if (typeof target.click === 'function') target.click();
        else target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
        await pause(0);
      }
      await pause(100);
    } catch (error) {
      note(errors, 'Check failed: ' + describe(error));
    } finally {
      post({ type: 'check', report });
    }
  });
})();
`.split(`
`).map(t=>t.trim()).filter(Boolean).join(" "),E=e=>e.replace(/<script(?=[\t\n\f\r />])/gi,`$& nonce=${a} `);function x(e,t){return`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${g}"><script nonce=${a}>${k(t.check)}<\/script>${E(e)}`}const T=10,y=300;function u(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function p(e){return Array.isArray(e)?e.filter(t=>typeof t=="string").slice(0,T).map(t=>t.slice(0,y)):[]}function m(e){return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.floor(e)):0}function C(e){const t=u(e)?e:{};return{errors:p(t.errors),blocked:p(t.blocked),textLength:m(t.textLength),overflowsWidth:t.overflowsWidth===!0,interactive:m(t.interactive)}}const l=(e,t)=>e===void 0||t(e),b=e=>typeof e=="number"&&Number.isFinite(e);function S(e){if(!u(e)||typeof e.completed!="boolean")return null;const{completed:t,score:r,maxScore:n,detail:o}=e;return!l(r,b)||!l(n,b)||!l(o,i=>typeof i=="string")?null:{completed:t,...r===void 0?{}:{score:r},...n===void 0?{}:{maxScore:n},...o===void 0?{}:{detail:o.slice(0,y)}}}function M(e){if(!u(e)||e.source!=="quri-artifact")return null;if(e.type==="check")return{type:"check",report:C(e.report)};if(e.type!=="report")return null;const t=S(e.result);return t?{type:"report",result:t}:null}function R({html:e,title:t,onReport:r}){const n=c.useRef(null),o=c.useMemo(()=>x(e,{check:!1}),[e]);return c.useEffect(()=>{const i=s=>{const d=n.current?.contentWindow;if(!d||s.origin!=="null"||s.source!==d)return;const f=M(s.data);f?.type==="report"&&r(f.result)};return window.addEventListener("message",i),()=>window.removeEventListener("message",i)},[r]),h.jsx("iframe",{ref:n,title:t,sandbox:"allow-scripts",srcDoc:o,className:"size-full border-0 bg-white"})}export{R as H,x as b,M as r};
