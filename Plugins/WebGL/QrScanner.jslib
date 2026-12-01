mergeInto(LibraryManager.library, {
  $HSQr__deps: ['$HSQrDecoderFactory'],
  $HSQr: {
    active: null,
    decoder: null,
    font: null,
    fontUrl: null,

    parseTheme: function(raw) {
      var defaults = {
        title: 'Scan QR code',
        hint: 'Point your camera at a QR code or choose an image.',
        cancelLabel: 'Cancel',
        uploadLabel: 'Choose image',
        retryLabel: 'Open camera',
        backdropColor: 'rgba(38, 31, 25, 0.56)',
        surfaceColor: '#e9e8ce',
        borderColor: '#443631',
        accentColor: '#ffdc76',
        textColor: '#382e2b',
        mutedTextColor: '#6b5a52',
        buttonBackgroundColor: '#76bff2',
        buttonTextColor: '#241d1a',
        borderWidthPx: 2,
        borderRadiusPx: 4,
        fontFamily: 'monospace',
        fontUrl: '',
        pixelated: false,
        customCss: ''
      };
      if (!raw) return defaults;
      var trimmed = String(raw).trim();
      if (!trimmed) return defaults;
      var input = null;
      if (trimmed.charAt(0) === '{') {
        try {
          input = JSON.parse(trimmed);
        } catch (error) {
          input = null;
        }
      } else {
        input = { fontUrl: trimmed };
      }
      if (!input || typeof input !== 'object') return defaults;
      function str(value, fallback) {
        return typeof value === 'string' && value.trim().length > 0 ? value : fallback;
      }
      function allowEmptyStr(value, fallback) {
        return typeof value === 'string' ? value : fallback;
      }
      return {
        title: str(input.title, defaults.title),
        hint: allowEmptyStr(input.hint, defaults.hint),
        cancelLabel: str(input.cancelLabel, defaults.cancelLabel),
        uploadLabel: str(input.uploadLabel, defaults.uploadLabel),
        retryLabel: str(input.retryLabel, defaults.retryLabel),
        backdropColor: str(input.backdropColor, defaults.backdropColor),
        surfaceColor: str(input.surfaceColor, defaults.surfaceColor),
        borderColor: str(input.borderColor, defaults.borderColor),
        accentColor: str(input.accentColor, defaults.accentColor),
        textColor: str(input.textColor, defaults.textColor),
        mutedTextColor: str(input.mutedTextColor, defaults.mutedTextColor),
        buttonBackgroundColor: str(input.buttonBackgroundColor, defaults.buttonBackgroundColor),
        buttonTextColor: str(input.buttonTextColor, defaults.buttonTextColor),
        borderWidthPx: typeof input.borderWidthPx === 'number' && input.borderWidthPx > 0 ? input.borderWidthPx : defaults.borderWidthPx,
        borderRadiusPx: typeof input.borderRadiusPx === 'number' && input.borderRadiusPx >= 0 ? input.borderRadiusPx : defaults.borderRadiusPx,
        fontFamily: str(input.fontFamily, defaults.fontFamily),
        fontUrl: allowEmptyStr(input.fontUrl, defaults.fontUrl),
        pixelated: Boolean(input.pixelated),
        customCss: allowEmptyStr(input.customCss, defaults.customCss)
      };
    },

    open: function(target, themeOrFont) {
      if (HSQr.active) HSQr.active.finish('');
      var theme = HSQr.parseTheme(themeOrFont);
      var dialog = document.createElement('dialog');
      dialog.setAttribute('aria-label', theme.title);
      dialog.dataset.unityQrScanner = '';
      if (theme.pixelated) dialog.dataset.pixelated = 'true';
      dialog.style.setProperty('--hsqr-backdrop', theme.backdropColor);
      dialog.style.setProperty('--hsqr-surface', theme.surfaceColor);
      dialog.style.setProperty('--hsqr-border', theme.borderColor);
      dialog.style.setProperty('--hsqr-accent', theme.accentColor);
      dialog.style.setProperty('--hsqr-text', theme.textColor);
      dialog.style.setProperty('--hsqr-muted', theme.mutedTextColor);
      dialog.style.setProperty('--hsqr-btn-bg', theme.buttonBackgroundColor);
      dialog.style.setProperty('--hsqr-btn-text', theme.buttonTextColor);
      dialog.style.setProperty('--hsqr-border-width', theme.borderWidthPx + 'px');
      dialog.style.setProperty('--hsqr-border-radius', theme.borderRadiusPx + 'px');
      dialog.style.setProperty('--hsqr-font', theme.fontFamily);

      var style = document.createElement('style');
      var baseRules = [
        '[data-unity-qr-scanner]{box-sizing:border-box;width:min(380px,calc(100% - 24px));max-height:calc(100% - 16px);max-height:calc(100dvh - 16px);overflow:auto;margin:auto;padding:12px;color:var(--hsqr-text);background:var(--hsqr-surface);border:var(--hsqr-border-width) solid var(--hsqr-border);border-radius:var(--hsqr-border-radius);box-shadow:0 4px 0 var(--hsqr-border);font-family:var(--hsqr-font);font-weight:600;font-size:18px;text-align:center}',
        '[data-unity-qr-scanner]{--left:max(12px,env(safe-area-inset-left,0px));--right:max(12px,env(safe-area-inset-right,0px));--top:max(12px,env(safe-area-inset-top,0px));--bottom:max(12px,env(safe-area-inset-bottom,0px));inset:var(--top) var(--right) var(--bottom) var(--left);width:min(380px,calc(100vw - var(--left) - var(--right)));max-height:calc(100dvh - var(--top) - var(--bottom))}',
        '[data-unity-qr-scanner][data-pixelated="true"]{image-rendering:pixelated;box-shadow:0 4px 0 var(--hsqr-border),4px 4px 0 rgba(0,0,0,.28)}',
        '[data-unity-qr-scanner]::backdrop{background:var(--hsqr-backdrop)}',
        '[data-unity-qr-scanner] header{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;gap:6px;margin-bottom:10px}',
        '[data-unity-qr-scanner] h2{margin:0;font:inherit;font-size:1.3em;line-height:1.1;color:var(--hsqr-text)}',
        '[data-unity-qr-scanner] button{box-sizing:border-box;cursor:pointer;min-height:44px;margin:0;padding:6px 12px;border:var(--hsqr-border-width) solid var(--hsqr-border);border-radius:var(--hsqr-border-radius);background:var(--hsqr-btn-bg);color:var(--hsqr-btn-text);box-shadow:inset 0 -3px rgba(0,0,0,.22),0 2px 0 var(--hsqr-border);font:inherit;font-size:.95em;line-height:1.1}',
        '[data-unity-qr-scanner] button:active{transform:translateY(2px);box-shadow:inset 0 -1px rgba(0,0,0,.22)}',
        '[data-unity-qr-scanner] button:focus-visible{outline:3px solid var(--hsqr-accent);outline-offset:2px}',
        '[data-unity-qr-scanner] .qr-back{padding:0;display:grid;place-items:center}',
        '[data-unity-qr-scanner] .qr-back i{width:18px;height:18px;background:currentColor;clip-path:polygon(0 40%,20% 40%,20% 20%,40% 20%,40% 0,60% 0,60% 20%,50% 20%,50% 40%,100% 40%,100% 60%,50% 60%,50% 80%,60% 80%,60% 100%,40% 100%,40% 80%,20% 80%,20% 60%,0 60%)}',
        '[data-unity-qr-scanner] .qr-preview{position:relative;display:grid;place-items:center;height:min(256px,48vh);background:#1b1a18;border:var(--hsqr-border-width) solid var(--hsqr-border);border-radius:var(--hsqr-border-radius);overflow:hidden}',
        '[data-unity-qr-scanner] video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}',
        '[data-unity-qr-scanner] .qr-guide{pointer-events:none;width:min(60%,30vh,152px);aspect-ratio:1;position:relative;filter:drop-shadow(1px 1px 0 var(--hsqr-border))}',
        '[data-unity-qr-scanner] .qr-guide i{position:absolute;width:16%;height:16%;box-sizing:border-box;border:solid var(--hsqr-accent);border-width:4px 0 0 4px}',
        '[data-unity-qr-scanner] .qr-guide i:nth-child(1){top:0;left:0}[data-unity-qr-scanner] .qr-guide i:nth-child(2){top:0;right:0;transform:rotate(90deg)}',
        '[data-unity-qr-scanner] .qr-guide i:nth-child(3){bottom:0;right:0;transform:rotate(180deg)}[data-unity-qr-scanner] .qr-guide i:nth-child(4){bottom:0;left:0;transform:rotate(270deg)}',
        '[data-unity-qr-scanner] .qr-hint{margin:8px 4px 0;font-size:.82em;line-height:1.25;color:var(--hsqr-muted)}',
        '[data-unity-qr-scanner] .qr-hint:empty{display:none}',
        '[data-unity-qr-scanner] [role=status]:not(:empty){padding:8px 4px 2px;font-size:.88em;line-height:1.2;color:var(--hsqr-text)}',
        '[data-unity-qr-scanner] footer{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}[data-unity-qr-scanner] footer button{flex:1 1 110px}',
        '[data-unity-qr-scanner] .qr-retry{background:var(--hsqr-accent);color:var(--hsqr-text)}',
        '[data-unity-qr-scanner] .qr-cancel{background:var(--hsqr-surface);color:var(--hsqr-text)}',
        '[data-unity-qr-scanner] [hidden]{display:none!important}'
      ];
      if (theme.customCss) baseRules.push(theme.customCss);
      style.textContent = baseRules.join('\n');
      dialog.appendChild(style);

      if (theme.fontUrl && window.FontFace && document.fonts) {
        if (!HSQr.font || HSQr.fontUrl !== theme.fontUrl) {
          HSQr.fontUrl = theme.fontUrl;
          HSQr.font = new FontFace('UnityQrUI', 'url(' + JSON.stringify(theme.fontUrl) + ')');
          document.fonts.add(HSQr.font);
        }
        HSQr.font.load().then(function() {
          dialog.style.setProperty('--hsqr-font', 'UnityQrUI, ' + theme.fontFamily);
          dialog.style.fontWeight = 'normal';
        }).catch(function() {});
      }

      function button(parent, text, click, className) {
        var element = document.createElement('button');
        element.type = 'button';
        element.textContent = text;
        element.onclick = click;
        if (className) element.className = className;
        parent.appendChild(element);
        return element;
      }

      var header = document.createElement('header');
      dialog.appendChild(header);
      var back = button(header, '', function() { finish(''); }, 'qr-back');
      back.setAttribute('aria-label', theme.cancelLabel);
      back.appendChild(document.createElement('i'));
      var titleEl = document.createElement('h2');
      titleEl.textContent = theme.title;
      header.appendChild(titleEl);

      var preview = document.createElement('div');
      preview.className = 'qr-preview';
      dialog.appendChild(preview);
      var video = document.createElement('video');
      video.muted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      preview.appendChild(video);
      var guide = document.createElement('div');
      guide.className = 'qr-guide';
      guide.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 4; i++) guide.appendChild(document.createElement('i'));
      preview.appendChild(guide);

      var hintEl = document.createElement('p');
      hintEl.className = 'qr-hint';
      hintEl.textContent = theme.hint;
      dialog.appendChild(hintEl);

      var status = document.createElement('div');
      status.setAttribute('role', 'status');
      dialog.appendChild(status);

      var controls = document.createElement('footer');
      dialog.appendChild(controls);
      var file = document.createElement('input');
      file.type = 'file';
      file.accept = 'image/*';
      file.hidden = true;
      dialog.appendChild(file);

      var retry = button(controls, theme.retryLabel, startCamera, 'qr-retry');
      button(controls, theme.uploadLabel, function() { file.click(); }, 'qr-upload');
      button(controls, theme.cancelLabel, function() { finish(''); }, 'qr-cancel');

      var canvas = document.createElement('canvas');
      var context = canvas.getContext('2d', { willReadFrequently: true });
      var stream = null, generation = 0, timer = 0, imageUrl = null, closed = false;

      function stopCamera() {
        preview.hidden = true;
        generation++;
        clearTimeout(timer);
        video.pause();
        if (stream) stream.getTracks().forEach(function(track) { track.stop(); });
        stream = null;
        video.srcObject = null;
      }

      function finish(text, silent) {
        if (closed) return;
        closed = true;
        HSQr.active = null;
        stopCamera();
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        document.removeEventListener('visibilitychange', visibility);
        window.removeEventListener('pagehide', pageHide);
        dialog.remove();
        if (!silent) SendMessage(target, 'ReceiveScan', text);
      }

      function pageHide() { finish(''); }

      function visibility() {
        if (!document.hidden) return;
        stopCamera();
        retry.hidden = false;
        status.textContent = 'Camera paused.';
      }

      function decode(image, width, height, maximum) {
        if (!width || !height || !context) return '';
        var scale = Math.min(1, maximum / Math.max(width, height));
        var w = Math.max(1, Math.round(width * scale)), h = Math.max(1, Math.round(height * scale));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        context.drawImage(image, 0, 0, w, h);
        if (!HSQr.decoder) HSQr.decoder = HSQrDecoderFactory();
        var result = HSQr.decoder(context.getImageData(0, 0, w, h).data, w, h);
        return result ? result.data : '';
      }

      function cameraFailed(message) {
        stopCamera();
        retry.hidden = false;
        status.textContent = message;
      }

      async function startCamera() {
        stopCamera();
        if (imageUrl) { URL.revokeObjectURL(imageUrl); imageUrl = null; }
        var epoch = generation;
        retry.hidden = true;
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          cameraFailed('Camera unavailable. Choose an image.');
          return;
        }
        status.textContent = 'Opening camera…';
        try {
          var camera = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }
          });
          if (closed || generation !== epoch) {
            camera.getTracks().forEach(function(track) { track.stop(); });
            return;
          }
          stream = camera;
          video.srcObject = stream;
          await video.play();
          if (closed || generation !== epoch) return;
          preview.hidden = false;
          status.textContent = '';
          function scanFrame() {
            if (closed || generation !== epoch) return;
            try {
              if (video.readyState >= 2) {
                var text = decode(video, video.videoWidth, video.videoHeight, 720);
                if (text) { finish(text); return; }
              }
            } catch (error) {
              cameraFailed('Camera image unavailable. Choose an image.');
              return;
            }
            timer = setTimeout(scanFrame, 160);
          }
          scanFrame();
        } catch (error) {
          if (!closed && generation === epoch) {
            cameraFailed(error.name === 'NotAllowedError'
              ? 'Allow camera access or choose an image.'
              : 'Camera unavailable. Choose an image.');
          }
        }
      }

      file.onchange = function() {
        var selected = file.files[0];
        file.value = '';
        if (!selected) return;
        stopCamera();
        retry.hidden = false;
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        imageUrl = URL.createObjectURL(selected);
        var src = imageUrl, img = new Image();
        img.onload = function() {
          if (closed || src !== imageUrl) return;
          try {
            var text = decode(img, img.naturalWidth, img.naturalHeight, 1600);
            if (text) finish(text);
            else status.textContent = 'No QR code found. Choose another image.';
          } catch (error) {
            status.textContent = 'Image unreadable. Choose another image.';
          } finally {
            URL.revokeObjectURL(src);
            if (src === imageUrl) imageUrl = null;
          }
        };
        img.onerror = function() {
          if (!closed && src === imageUrl) {
            URL.revokeObjectURL(src);
            imageUrl = null;
            status.textContent = 'Image unreadable. Choose another image.';
          }
        };
        img.src = src;
      };

      dialog.addEventListener('cancel', function(event) { event.preventDefault(); finish(''); });
      document.addEventListener('visibilitychange', visibility);
      window.addEventListener('pagehide', pageHide);
      HSQr.active = { target: target, finish: finish };
      (document.fullscreenElement || document.body).appendChild(dialog);
      if (dialog.showModal) dialog.showModal();
      else { dialog.setAttribute('open', ''); dialog.style.position = 'fixed'; dialog.style.inset = '0'; }
      startCamera();
    }
  },
  HSQr_Open__deps: ['$HSQr', '$UTF8ToString'],
  HSQr_Open: function(target, themeJson) {
    HSQr.open(UTF8ToString(target), themeJson ? UTF8ToString(themeJson) : null);
  },
  HSQr_Close__deps: ['$HSQr', '$UTF8ToString'],
  HSQr_Close: function(target) {
    if (HSQr.active && HSQr.active.target === UTF8ToString(target)) HSQr.active.finish('', true);
  }
});
