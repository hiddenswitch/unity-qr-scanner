using System;
using System.Runtime.InteropServices;
using UnityEngine;
using UnityEngine.Scripting;

namespace HiddenSwitch.QrScanner
{
    /// <summary>Scans once and delivers the QR text. Disabling the owner cancels capture.</summary>
    public sealed class QrScanner : MonoBehaviour
    {
        static int nextId;
        Action<string> decoded;

        public static bool Supported => Application.platform == RuntimePlatform.WebGLPlayer;

        public static void Open(Transform owner, Action<string> onDecoded, string fontUrl = null)
        {
            Open(owner, onDecoded, QrScannerTheme.FromFontUrl(fontUrl));
        }

        public static void Open(Transform owner, Action<string> onDecoded, QrScannerTheme theme)
        {
            if (owner == null) throw new ArgumentNullException(nameof(owner));
            if (onDecoded == null) throw new ArgumentNullException(nameof(onDecoded));
            if (!Supported || !owner.gameObject.activeInHierarchy) return;
            var view = new GameObject("QrScanner_" + ++nextId);
            view.transform.SetParent(owner, false);
            var scanner = view.AddComponent<QrScanner>();
            scanner.decoded = onDecoded;
#if UNITY_WEBGL && !UNITY_EDITOR
            HSQr_Open(view.name, theme.ToJson());
#endif
        }

        [Preserve]
        public void ReceiveScan(string text)
        {
            var notify = decoded;
            decoded = null;
            Destroy(gameObject);
            if (!string.IsNullOrEmpty(text)) notify?.Invoke(text);
        }

        void OnDisable()
        {
            decoded = null;
#if UNITY_WEBGL && !UNITY_EDITOR
            HSQr_Close(gameObject.name);
#endif
        }

#if UNITY_WEBGL && !UNITY_EDITOR
        [DllImport("__Internal")] static extern void HSQr_Open(string target, string themeJson);
        [DllImport("__Internal")] static extern void HSQr_Close(string target);
#endif
    }
}
