
const SITE_SHARE_URL = "https://496h.app/";
const SITE_SHARE_TITLE = "496H.APP 导航 · 港澳资讯与精选网址大全";
const SITE_SHARE_TEXT = "🔥 强烈推荐收藏！496H.APP 网址导航 —— 精选 1,470+ 实用网站、134 个分类，一站直达澳门/香港资讯、实时动态、AI神器与常用工具！\n✨ 手机/PC自适应 · 站内打开免跳转 · 永不迷路！\n👉 点击直达：https://496h.app/\n💬 客服 Telegram：@ws5986789";
const TG_SERVICE_URL = "https://t.me/ws5986789";

function showToast(msg) {
  let t = document.getElementById('globalToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'globalToast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function copyText(text, okMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(okMsg || '已复制到剪贴板')).catch(() => fallbackCopy(text, okMsg));
  } else {
    fallbackCopy(text, okMsg);
  }
}
function fallbackCopy(text, okMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast(okMsg || '已复制到剪贴板'); } catch(e) { showToast('请手动复制链接'); }
  document.body.removeChild(ta);
}

// In-site viewer modal
function ensureViewerModal() {
  if (document.getElementById('inSiteViewer')) return;
  const div = document.createElement('div');
  div.id = 'inSiteViewer';
  div.className = 'viewer-overlay';
  div.innerHTML = `
    <div class="viewer-topbar">
      <div class="viewer-left">
        <button type="button" class="viewer-back-btn" onclick="closeInSiteViewer()">← 返回本网站</button>
        <span class="viewer-title" id="viewerTitle">站内浏览</span>
      </div>
      <div class="viewer-right">
        <a id="viewerExtLink" class="viewer-ext-link" href="#" target="_blank" rel="noopener noreferrer">新窗口打开 ↗</a>
      </div>
    </div>
    <div class="viewer-tip">提示：如遇部分外部网站因安全策略无法在窗口内显示，请点击右上角「新窗口打开」访问。</div>
    <div class="viewer-frame-wrap">
      <iframe id="viewerFrame" class="viewer-frame" src="about:blank" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>
    </div>
  `;
  document.body.appendChild(div);
}

function openInSiteViewer(url, title) {
  ensureViewerModal();
  const overlay = document.getElementById('inSiteViewer');
  const frame = document.getElementById('viewerFrame');
  const titleEl = document.getElementById('viewerTitle');
  const ext = document.getElementById('viewerExtLink');
  titleEl.textContent = title || '站内浏览';
  ext.href = url;
  frame.src = url;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInSiteViewer() {
  const overlay = document.getElementById('inSiteViewer');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.getElementById('viewerFrame').src = 'about:blank';
  document.body.style.overflow = '';
}

// Share modal (screenshot 1 style + 496h.APP QR code)
function ensureShareModal() {
  if (document.getElementById('shareModalOverlay')) return;
  const tgUrl = 'https://t.me/share/url?url=' + encodeURIComponent(SITE_SHARE_URL) + '&text=' + encodeURIComponent(SITE_SHARE_TEXT);
  const waUrl = 'https://wa.me/?text=' + encodeURIComponent(SITE_SHARE_TEXT);
  const xUrl = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(SITE_SHARE_TEXT);

  const div = document.createElement('div');
  div.id = 'shareModalOverlay';
  div.className = 'share-overlay';
  div.innerHTML = `
    <div class="share-dialog" role="dialog" aria-modal="true" aria-label="分享导航给好友">
      <div class="share-dialog-hdr">
        <span>⌄ 分享导航给好友</span>
        <button type="button" class="share-close-btn" onclick="closeShareModal()">×</button>
      </div>
      <div class="share-card-orange">
        <div class="share-card-title">496H.APP导航</div>
        <div class="share-card-sub">扫码或复制链接直达 · 客服 @ws5986789</div>
        <div class="share-qr-box">
          <img src="qr-496h.png" alt="496H.APP 二维码" />
          <div class="share-qr-tip">可使用微信 / 浏览器 / 相机扫码</div>
        </div>
        <div class="share-steps">
          <span>① 好友扫码</span>
          <span>② 打开导航</span>
          <span>③ 快速选线</span>
        </div>
      </div>
      <div class="share-link-row">
        <span class="share-link-text">${SITE_SHARE_URL}</span>
        <button type="button" class="share-copy-inline" onclick="copyText(SITE_SHARE_URL, '已复制导航链接！')">复制链接</button>
      </div>
      <div class="share-actions-grid">
        <button type="button" class="share-circle-btn" onclick="copyText(SITE_SHARE_TEXT, '已复制推荐文案与链接！')">
          <span class="share-circle-icon" style="background:#3b82f6;">链</span>
          <span>复制文案</span>
        </button>
        <button type="button" class="share-circle-btn" onclick="saveSharePoster()">
          <span class="share-circle-icon" style="background:#f97316;">↓</span>
          <span>保存海报</span>
        </button>
        <button type="button" class="share-circle-btn" onclick="triggerSystemShare()">
          <span class="share-circle-icon" style="background:#22c55e;">↗</span>
          <span>系统分享</span>
        </button>
      </div>
      <div class="share-social-row">
        <a class="social-pill tg" href="${tgUrl}" target="_blank" rel="noopener noreferrer">Telegram</a>
        <a class="social-pill wa" href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a class="social-pill x" href="${xUrl}" target="_blank" rel="noopener noreferrer">X 分享</a>
      </div>
    </div>
  `;
  div.addEventListener('click', (e) => { if (e.target === div) closeShareModal(); });
  document.body.appendChild(div);
}

function openShareModal() {
  ensureShareModal();
  document.getElementById('shareModalOverlay').classList.add('open');
}
function closeShareModal() {
  const el = document.getElementById('shareModalOverlay');
  if (el) el.classList.remove('open');
}

function triggerSystemShare() {
  if (navigator.share) {
    navigator.share({
      title: SITE_SHARE_TITLE,
      text: SITE_SHARE_TEXT,
      url: SITE_SHARE_URL
    }).catch(() => {});
  } else {
    copyText(SITE_SHARE_TEXT, '当前环境不支持系统分享，已为您复制文案与链接！');
  }
}

// Auto-wire ESC & Back to top
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeInSiteViewer();
    closeShareModal();
  }
});

window.addEventListener('scroll', () => {
  const bt = document.getElementById('backTop');
  if (bt) bt.classList.toggle('show', window.scrollY > 360);
});


// Generate & download full orange share poster (fallback to qr-496h.png)
function saveSharePoster() {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function () {
    try {
      const W = 720, H = 960;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Rounded gradient card background
      const grad = ctx.createLinearGradient(0, 0, W * 0.4, H);
      grad.addColorStop(0, '#fde68a');
      grad.addColorStop(0.55, '#fb923c');
      grad.addColorStop(1, '#f97316');
      ctx.fillStyle = grad;
      roundRect(ctx, 0, 0, W, H, 36);
      ctx.fill();

      // Title
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7c2d12';
      ctx.font = 'bold 54px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('496H.APP导航', W / 2, 118);

      // Subtitle
      ctx.fillStyle = '#9a3412';
      ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('扫码或复制链接直达 · 客服 @ws5986789', W / 2, 168);

      // White QR card
      const qrBoxW = 460, qrBoxH = 510;
      const qrBoxX = (W - qrBoxW) / 2, qrBoxY = 220;
      ctx.fillStyle = '#ffffff';
      roundRect(ctx, qrBoxX, qrBoxY, qrBoxW, qrBoxH, 28);
      ctx.fill();

      // QR image
      const qrSize = 390;
      ctx.drawImage(img, (W - qrSize) / 2, qrBoxY + 35, qrSize, qrSize);

      // Tip below QR
      ctx.fillStyle = '#6b7280';
      ctx.font = '22px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('可使用微信 / 浏览器 / 相机扫码', W / 2, qrBoxY + 472);

      // Divider
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(60, 795);
      ctx.lineTo(W - 60, 795);
      ctx.stroke();

      // Steps
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 26px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('① 好友扫码', W * 0.22, 848);
      ctx.fillText('② 打开导航', W * 0.5, 848);
      ctx.fillText('③ 快速选线', W * 0.78, 848);

      // URL footer
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(SITE_SHARE_URL, W / 2, 910);

      const link = document.createElement('a');
      link.download = '496H-APP-分享海报.png';
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('已生成并保存分享海报！');
    } catch (err) {
      fallbackDownloadQR();
    }
  };
  img.onerror = fallbackDownloadQR;
  img.src = 'qr-496h.png';
}

function fallbackDownloadQR() {
  const link = document.createElement('a');
  link.href = 'qr-496h.png';
  link.download = '496H-APP-QRCode.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('正在保存二维码图片...');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
