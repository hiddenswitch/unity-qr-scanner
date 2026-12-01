# Hidden Switch QR Scanner (`com.hiddenswitch.qr-scanner`)

On-device QR scanning for Unity WebGL players using the rear camera or a chosen image file. The bundled `jsQR` 1.4.0 decoder processes pixels locally in the browser with no runtime network dependencies.

## Installation

Add via Unity Package Manager (git URL) or vendor into `Packages/com.hiddenswitch.qr-scanner/`:

```json
{
  "dependencies": {
    "com.hiddenswitch.qr-scanner": "https://github.com/hiddenswitch/unity-qr-scanner.git"
  }
}
```

Or when vendored locally:

```json
{
  "dependencies": {
    "com.hiddenswitch.qr-scanner": "file:com.hiddenswitch.qr-scanner"
  }
}
```

## Basic Usage

Call `QrScanner.Open` from a button on the active screen. The callback receives the decoded text. The `owner` transform controls the scanner lifetime: closing the dialog, disabling the owner, or unloading the page releases the camera. Backgrounding the page pauses the camera until the user taps retry.

```csharp
using HiddenSwitch.QrScanner;

void Scan()
{
    if (QrScanner.Supported)
        QrScanner.Open(transform, text => HandleQrText(text));
}
```

The legacy `fontUrl` overload remains supported for backward compatibility:

```csharp
QrScanner.Open(transform, HandleQrText, fontUrl: "TemplateData/ui-font.woff2");
```

## Theming & Skinning (`QrScannerTheme`)

Pass a `QrScannerTheme` to customize copy, colors, borders, typography, pixel-art crispness, and optional CSS overrides:

```csharp
var theme = QrScannerTheme.PixelArcade(
    title: "Scan Table QR",
    hint: "Point your camera at a friend's invite code.",
    surfaceColor: "#fbf1da",
    borderColor: "#3b2316",
    accentColor: "#f2b84b",
    textColor: "#2f1b12",
    mutedTextColor: "#75523d",
    buttonBackgroundColor: "#c94a38",
    buttonTextColor: "#fff8eb"
);

QrScanner.Open(transform, HandleQrText, theme);
```

### Available Fields

| Field | Purpose |
| --- | --- |
| `title`, `hint`, `cancelLabel`, `uploadLabel`, `retryLabel` | Dialog heading, helper text, and button labels |
| `backdropColor`, `surfaceColor`, `borderColor`, `accentColor` | Modal backdrop, panel background, border, and reticle/accent colors |
| `textColor`, `mutedTextColor`, `buttonBackgroundColor`, `buttonTextColor` | Typography and button colors |
| `borderWidthPx`, `borderRadiusPx` | Frame/button border thickness and corner rounding |
| `fontFamily`, `fontUrl` | CSS font stack and optional web font URL loaded via `FontFace` |
| `pixelated` | Enables `image-rendering: pixelated` and crisp stepped shadows |
| `customCss` | Optional raw CSS appended inside the scanner `<dialog>` style tag |

### CSS Custom Properties

The WebGL `<dialog data-unity-qr-scanner>` exposes CSS custom properties (`--hsqr-backdrop`, `--hsqr-surface`, `--hsqr-border`, `--hsqr-accent`, `--hsqr-text`, `--hsqr-muted`, `--hsqr-btn-bg`, `--hsqr-btn-text`, `--hsqr-border-width`, `--hsqr-border-radius`, `--hsqr-font`) that can be referenced or overridden in `customCss`.

## Browser Requirements

Browser camera access requires a secure context (HTTPS or `localhost`) and user permission. A cross-origin player `<iframe>` must also receive `allow="camera"` from its embedding page. The image picker remains available whenever camera access is unavailable or denied.
