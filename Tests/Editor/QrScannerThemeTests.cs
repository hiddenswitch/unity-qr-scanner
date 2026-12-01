using System;
using NUnit.Framework;
using UnityEngine;

namespace HiddenSwitch.QrScanner.Tests
{
    public class QrScannerThemeTests
    {
        [Test]
        public void DefaultTheme_HasPopulatedFieldsAndRoundTripsJson()
        {
            var theme = QrScannerTheme.Default;
            var json = theme.ToJson();
            var roundTripped = JsonUtility.FromJson<QrScannerTheme>(json);

            Assert.That(roundTripped.title, Is.EqualTo("Scan QR code"));
            Assert.That(roundTripped.cancelLabel, Is.EqualTo("Cancel"));
            Assert.That(roundTripped.uploadLabel, Is.EqualTo("Choose image"));
            Assert.That(roundTripped.borderWidthPx, Is.GreaterThan(0));
            Assert.That(roundTripped.borderRadiusPx, Is.GreaterThanOrEqualTo(0));
            Assert.That(roundTripped.surfaceColor, Is.Not.Empty);
            Assert.That(roundTripped.accentColor, Is.Not.Empty);
            Assert.That(roundTripped.pixelated, Is.False);
        }

        [Test]
        public void PixelArcadePreset_EnablesPixelatedSharpCorners()
        {
            var theme = QrScannerTheme.PixelArcade(
                title: "Join Kitchen",
                accentColor: "#f7c948",
                surfaceColor: "#fff4dc",
                buttonBackgroundColor: "#c84630");

            Assert.That(theme.title, Is.EqualTo("Join Kitchen"));
            Assert.That(theme.accentColor, Is.EqualTo("#f7c948"));
            Assert.That(theme.surfaceColor, Is.EqualTo("#fff4dc"));
            Assert.That(theme.buttonBackgroundColor, Is.EqualTo("#c84630"));
            Assert.That(theme.pixelated, Is.True);
            Assert.That(theme.borderRadiusPx, Is.EqualTo(0));
            Assert.That(theme.borderWidthPx, Is.EqualTo(3));
        }

        [Test]
        public void Normalized_FillsUnsetFieldsFromDefaultAndPreservesZeroRadius()
        {
            var partial = new QrScannerTheme
            {
                title = "Scan Invite",
                borderRadiusPx = 0,
                pixelated = true,
                customCss = "[data-unity-qr-scanner]{letter-spacing:1px}"
            };

            var normalized = partial.Normalized();

            Assert.That(normalized.title, Is.EqualTo("Scan Invite"));
            Assert.That(normalized.cancelLabel, Is.EqualTo(QrScannerTheme.Default.cancelLabel));
            Assert.That(normalized.uploadLabel, Is.EqualTo(QrScannerTheme.Default.uploadLabel));
            Assert.That(normalized.surfaceColor, Is.EqualTo(QrScannerTheme.Default.surfaceColor));
            Assert.That(normalized.borderWidthPx, Is.EqualTo(QrScannerTheme.Default.borderWidthPx));
            Assert.That(normalized.borderRadiusPx, Is.EqualTo(0));
            Assert.That(normalized.pixelated, Is.True);
            Assert.That(normalized.customCss, Is.EqualTo(partial.customCss));
        }

        [Test]
        public void FromFontUrl_PreservesFontUrlOnDefaultTheme()
        {
            var theme = QrScannerTheme.FromFontUrl("https://example.com/pixel.woff2");

            Assert.That(theme.fontUrl, Is.EqualTo("https://example.com/pixel.woff2"));
            Assert.That(theme.title, Is.EqualTo(QrScannerTheme.Default.title));
        }

        [Test]
        public void Open_ValidatesArguments()
        {
            var host = new GameObject("QrScannerTestHost");
            try
            {
                Assert.Throws<ArgumentNullException>(() => QrScanner.Open(null, _ => { }));
                Assert.Throws<ArgumentNullException>(() => QrScanner.Open(host.transform, null));
                Assert.Throws<ArgumentNullException>(() => QrScanner.Open(null, _ => { }, QrScannerTheme.Default));
                Assert.Throws<ArgumentNullException>(() => QrScanner.Open(host.transform, null, QrScannerTheme.Default));
            }
            finally
            {
                UnityEngine.Object.DestroyImmediate(host);
            }
        }
    }
}
