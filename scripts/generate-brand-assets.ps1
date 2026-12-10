# Generates the MUJIX social preview image and raster icons.
# Run from the project root: powershell -ExecutionPolicy Bypass -File scripts/generate-brand-assets.ps1
# Uses the same palette as src/index.css so the assets match the website.

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$public = Join-Path $root "public"
if (-not (Test-Path $public)) { New-Item -ItemType Directory -Path $public | Out-Null }

function Color([int]$r, [int]$g, [int]$b, [int]$a = 255) {
  return [System.Drawing.Color]::FromArgb($a, $r, $g, $b)
}

function RoundedPath([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function Font([string]$name, [single]$size, [System.Drawing.FontStyle]$style) {
  return [System.Drawing.Font]::new($name, $size, $style, [System.Drawing.GraphicsUnit]::Pixel)
}

$bg = Color 246 245 242
$surface = Color 255 255 255
$line = Color 226 224 218
$ink = Color 11 11 12
$muted = Color 85 82 76
$accent = Color 194 65 12
$accentBright = Color 255 138 76
$cream = Color 242 241 237
$panelLine = Color 38 38 42

$sf = [System.Drawing.StringFormat]::GenericTypographic.Clone()
$sf.FormatFlags = $sf.FormatFlags -bor [System.Drawing.StringFormatFlags]::NoWrap
$sfWrap = [System.Drawing.StringFormat]::GenericTypographic.Clone()

# ---------------------------------------------------------------- OG image
$og = [System.Drawing.Bitmap]::new(1200, 630)
$g = [System.Drawing.Graphics]::FromImage($og)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

$bgBrush = [System.Drawing.SolidBrush]::new($bg)
$surfaceBrush = [System.Drawing.SolidBrush]::new($surface)
$inkBrush = [System.Drawing.SolidBrush]::new($ink)
$mutedBrush = [System.Drawing.SolidBrush]::new($muted)
$accentBrush = [System.Drawing.SolidBrush]::new($accent)
$accentBrightBrush = [System.Drawing.SolidBrush]::new($accentBright)
$creamBrush = [System.Drawing.SolidBrush]::new($cream)

$g.FillRectangle($bgBrush, 0, 0, 1200, 630)

# Dot grid on the light side, echoing the hero background.
$dotBrush = [System.Drawing.SolidBrush]::new((Color 226 224 218 120))
for ($x = 32; $x -lt 820; $x += 24) {
  for ($y = 32; $y -lt 630; $y += 24) {
    $g.FillEllipse($dotBrush, $x, $y, 2, 2)
  }
}

# Dark identity panel on the right.
$panelBrush = [System.Drawing.SolidBrush]::new($ink)
$g.FillRectangle($panelBrush, 820, 0, 380, 630)
$g.FillRectangle($accentBrush, 820, 0, 6, 630)

$panelDotBrush = [System.Drawing.SolidBrush]::new($panelLine)
for ($x = 846; $x -lt 1200; $x += 26) {
  for ($y = 26; $y -lt 630; $y += 26) {
    $g.FillEllipse($panelDotBrush, $x, $y, 2, 2)
  }
}

# Large M mark.
$mPen = [System.Drawing.Pen]::new($accentBright, [single]18)
$mPen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Miter
$mPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Square
$mPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Square
$mPoints = @(
  [System.Drawing.PointF]::new(935, 238),
  [System.Drawing.PointF]::new(935, 126),
  [System.Drawing.PointF]::new(1010, 214),
  [System.Drawing.PointF]::new(1085, 126),
  [System.Drawing.PointF]::new(1085, 238)
)
$g.DrawLines($mPen, $mPoints)

$fontMujix = Font "Segoe UI Black" 62 ([System.Drawing.FontStyle]::Regular)
$mujixSize = $g.MeasureString("MUJIX", $fontMujix, [System.Drawing.PointF]::new(0, 0), $sf)
$g.DrawString("MUJIX", $fontMujix, $creamBrush, [single](1010 - ($mujixSize.Width / 2)), [single]272, $sf)

$g.FillRectangle($accentBrightBrush, 978, 356, 64, 4)

$fontKicker = Font "Segoe UI Semibold" 16 ([System.Drawing.FontStyle]::Regular)
$kickerSize = $g.MeasureString("PORTFOLIO", $fontKicker, [System.Drawing.PointF]::new(0, 0), $sf)
$g.DrawString("PORTFOLIO", $fontKicker, [System.Drawing.SolidBrush]::new($muted), [single](1010 - ($kickerSize.Width / 2)), [single]390, $sf)

$fontPanelBottom = Font "Segoe UI" 15 ([System.Drawing.FontStyle]::Regular)
$panelBottomSize = $g.MeasureString("FRONTEND  |  REACT  |  PYTHON", $fontPanelBottom, [System.Drawing.PointF]::new(0, 0), $sf)
$g.DrawString("FRONTEND  |  REACT  |  PYTHON", $fontPanelBottom, [System.Drawing.SolidBrush]::new($muted), [single](1010 - ($panelBottomSize.Width / 2)), [single]548, $sf)

# Eyebrow badge.
$badgePath = RoundedPath 80 68 178 42 21
$badgeFill = [System.Drawing.SolidBrush]::new($surface)
$badgeBorder = [System.Drawing.Pen]::new($line, [single]1.5)
$g.FillPath($badgeFill, $badgePath)
$g.DrawPath($badgeBorder, $badgePath)
$g.FillEllipse($accentBrush, 98, 87, 9, 9)
$fontBadge = Font "Segoe UI Semibold" 15 ([System.Drawing.FontStyle]::Regular)
$g.DrawString("PORTFOLIO", $fontBadge, $inkBrush, 118, 80, $sf)

# Name.
$fontTitle = Font "Segoe UI Semibold" 64 ([System.Drawing.FontStyle]::Regular)
$g.DrawString("Mujibur Rahman A", $fontTitle, $inkBrush, 80, 148, $sf)
$g.FillRectangle($accentBrush, 82, 238, 92, 8)

# Role line.
$fontRole = Font "Segoe UI Semibold" 29 ([System.Drawing.FontStyle]::Regular)
$roleMain = "Frontend & React Developer"
$roleEnd = " / Python Enthusiast"
$roleMainSize = $g.MeasureString($roleMain, $fontRole, [System.Drawing.PointF]::new(0, 0), $sf)
$g.DrawString($roleMain, $fontRole, $accentBrush, 80, 270, $sf)
$g.DrawString($roleEnd, $fontRole, $mutedBrush, [single](80 + $roleMainSize.Width + 4), 270, $sf)

# Supporting line.
$fontDesc = Font "Segoe UI" 23 ([System.Drawing.FontStyle]::Regular)
$descRect = [System.Drawing.RectangleF]::new(80, 336, 660, 100)
$g.DrawString("I build fast, accessible React interfaces and use Python to automate the rest.", $fontDesc, $mutedBrush, $descRect, $sfWrap)

# Availability.
$g.FillEllipse($accentBrush, 84, 478, 10, 10)
$fontAvailability = Font "Segoe UI Semibold" 20 ([System.Drawing.FontStyle]::Regular)
$g.DrawString("Open to internships and entry-level roles", $fontAvailability, $inkBrush, 104, 469, $sf)

# Technology chips.
$chipLabels = @("React 19", "Vite", "Tailwind CSS", "Accessibility")
$fontChip = Font "Segoe UI Semibold" 14 ([System.Drawing.FontStyle]::Regular)
$chipX = 80
$chipY = 530
$chipH = 36
foreach ($label in $chipLabels) {
  $chipTextSize = $g.MeasureString($label, $fontChip, [System.Drawing.PointF]::new(0, 0), $sf)
  $chipW = $chipTextSize.Width + 28
  $chipPath = RoundedPath $chipX $chipY $chipW $chipH 18
  $g.FillPath($surfaceBrush, $chipPath)
  $g.DrawPath($badgeBorder, $chipPath)
  $g.DrawString($label, $fontChip, $inkBrush, [single]($chipX + 14), [single]($chipY + 8), $sf)
  $chipX += $chipW + 12
}

$ogPath = Join-Path $public "og-image.png"
$og.Save($ogPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$og.Dispose()

# ---------------------------------------------------------------- Icon master
$iconSize = 720
$icon = [System.Drawing.Bitmap]::new($iconSize, $iconSize)
$ig = [System.Drawing.Graphics]::FromImage($icon)
$ig.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$ig.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$ig.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$ig.FillRectangle([System.Drawing.SolidBrush]::new($ink), 0, 0, $iconSize, $iconSize)

$iconPen = [System.Drawing.Pen]::new($accentBright, [single]84)
$iconPen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Miter
$iconPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Square
$iconPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Square
$iconPoints = @(
  [System.Drawing.PointF]::new(244, 562),
  [System.Drawing.PointF]::new(244, 174),
  [System.Drawing.PointF]::new(360, 404),
  [System.Drawing.PointF]::new(476, 174),
  [System.Drawing.PointF]::new(476, 562)
)
$ig.DrawLines($iconPen, $iconPoints)
$ig.Dispose()

function Save-Icon([int]$size, [string]$fileName) {
  $bitmap = [System.Drawing.Bitmap]::new($size, $size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.DrawImage($icon, 0, 0, $size, $size)
  $bitmap.Save((Join-Path $public $fileName), [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $bitmap.Dispose()
}

Save-Icon 180 "apple-touch-icon.png"
Save-Icon 32 "favicon-32x32.png"
$icon.Dispose()

Write-Host "Generated og-image.png, apple-touch-icon.png, and favicon-32x32.png in public/"
