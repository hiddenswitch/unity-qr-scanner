using System;
using UnityEngine;

namespace HiddenSwitch.QrScanner
{
    /// <summary>
    /// Visual skin and copy configuration for the WebGL QR scanner modal.
    /// Any unset string field falls back to <see cref="Default"/> when serialized.
    /// </summary>
    [Serializable]
    public struct QrScannerTheme
    {
        public string title;
        public string hint;
        public string cancelLabel;
        public string uploadLabel;
        public string retryLabel;

        public string backdropColor;
        public string surfaceColor;
        public string borderColor;
        public string accentColor;
        public string textColor;
        public string mutedTextColor;
        public string buttonBackgroundColor;
        public string buttonTextColor;

        public int borderWidthPx;
        public int borderRadiusPx;
        public string fontFamily;
        public string fontUrl;
        public bool pixelated;
        public string customCss;

        public static QrScannerTheme Default => new QrScannerTheme
        {
            title = "Scan QR code",
            hint = "Point your camera at a QR code or choose an image.",
            cancelLabel = "Cancel",
            uploadLabel = "Choose image",
            retryLabel = "Open camera",
            backdropColor = "rgba(38, 31, 25, 0.56)",
            surfaceColor = "#e9e8ce",
            borderColor = "#443631",
            accentColor = "#ffdc76",
            textColor = "#382e2b",
            mutedTextColor = "#6b5a52",
            buttonBackgroundColor = "#76bff2",
            buttonTextColor = "#241d1a",
            borderWidthPx = 2,
            borderRadiusPx = 4,
            fontFamily = "monospace",
            fontUrl = string.Empty,
            pixelated = false,
            customCss = string.Empty,
        };

        /// <summary>
        /// Crisp pixel-art arcade preset with sharp edges and <c>image-rendering: pixelated</c>.
        /// </summary>
        public static QrScannerTheme PixelArcade(
            string title = "Scan QR code",
            string hint = "Center the QR code inside the frame.",
            string surfaceColor = "#f5ecd7",
            string borderColor = "#2c1e18",
            string accentColor = "#f4b41b",
            string textColor = "#2c1e18",
            string mutedTextColor = "#6d5244",
            string buttonBackgroundColor = "#d9573b",
            string buttonTextColor = "#fff8eb",
            string backdropColor = "rgba(22, 14, 11, 0.72)",
            string fontFamily = "monospace",
            string fontUrl = "",
            string cancelLabel = "Cancel",
            string uploadLabel = "Choose image",
            string retryLabel = "Open camera",
            string customCss = "")
        {
            return new QrScannerTheme
            {
                title = title,
                hint = hint,
                cancelLabel = cancelLabel,
                uploadLabel = uploadLabel,
                retryLabel = retryLabel,
                backdropColor = backdropColor,
                surfaceColor = surfaceColor,
                borderColor = borderColor,
                accentColor = accentColor,
                textColor = textColor,
                mutedTextColor = mutedTextColor,
                buttonBackgroundColor = buttonBackgroundColor,
                buttonTextColor = buttonTextColor,
                borderWidthPx = 3,
                borderRadiusPx = 0,
                fontFamily = fontFamily,
                fontUrl = fontUrl ?? string.Empty,
                pixelated = true,
                customCss = customCss ?? string.Empty,
            };
        }

        /// <summary>Builds the default theme with an optional custom web font URL.</summary>
        public static QrScannerTheme FromFontUrl(string fontUrl)
        {
            var theme = Default;
            theme.fontUrl = fontUrl ?? string.Empty;
            return theme;
        }

        /// <summary>Returns a copy with any missing fields filled from <see cref="Default"/>.</summary>
        public QrScannerTheme Normalized()
        {
            var fallback = Default;
            return new QrScannerTheme
            {
                title = Fallback(title, fallback.title),
                hint = hint ?? fallback.hint,
                cancelLabel = Fallback(cancelLabel, fallback.cancelLabel),
                uploadLabel = Fallback(uploadLabel, fallback.uploadLabel),
                retryLabel = Fallback(retryLabel, fallback.retryLabel),
                backdropColor = Fallback(backdropColor, fallback.backdropColor),
                surfaceColor = Fallback(surfaceColor, fallback.surfaceColor),
                borderColor = Fallback(borderColor, fallback.borderColor),
                accentColor = Fallback(accentColor, fallback.accentColor),
                textColor = Fallback(textColor, fallback.textColor),
                mutedTextColor = Fallback(mutedTextColor, fallback.mutedTextColor),
                buttonBackgroundColor = Fallback(buttonBackgroundColor, fallback.buttonBackgroundColor),
                buttonTextColor = Fallback(buttonTextColor, fallback.buttonTextColor),
                borderWidthPx = borderWidthPx > 0 ? borderWidthPx : fallback.borderWidthPx,
                borderRadiusPx = borderRadiusPx >= 0 ? borderRadiusPx : fallback.borderRadiusPx,
                fontFamily = Fallback(fontFamily, fallback.fontFamily),
                fontUrl = fontUrl ?? string.Empty,
                pixelated = pixelated,
                customCss = customCss ?? string.Empty,
            };
        }

        /// <summary>Serializes the normalized theme to JSON for the WebGL bridge.</summary>
        public string ToJson()
        {
            return JsonUtility.ToJson(Normalized());
        }

        static string Fallback(string value, string fallback)
        {
            return string.IsNullOrWhiteSpace(value) ? fallback : value;
        }
    }
}
