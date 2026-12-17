# Makes the owner's Flow pictures small enough for the phone.
# Every picture in app/assets/pictures is copied once, as is, to content/pictures-original, and replaced by a 1280px
# wide JPEG (quality 82). Run again after adding pictures: a picture already copied is not copied again.
#   powershell -ExecutionPolicy Bypass -File scripts\shrink-pictures.ps1
$root = Split-Path $PSScriptRoot -Parent
$src = Join-Path $root "app\assets\pictures"
$orig = Join-Path $root "content\pictures-original"
New-Item -ItemType Directory -Force $orig | Out-Null
Add-Type -AssemblyName System.Drawing
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)
foreach ($f in Get-ChildItem $src -File | Where-Object { $_.Extension -match '^\.(jpg|jpeg|png|webp)$' }) {
  $keep = Join-Path $orig $f.Name
  $already = Test-Path (Join-Path $orig ($f.BaseName + '.*'))
  if ($already -and $f.Extension -eq '.jpg' -and (Get-Item $f.FullName).Length -lt 400KB) { continue }
  if (-not (Test-Path $keep)) { Copy-Item $f.FullName $keep }
  $img = [System.Drawing.Image]::FromFile($keep)
  $w = 1280; $h = [int]($img.Height * $w / $img.Width)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $w, $h)
  $img.Dispose(); $g.Dispose()
  $out = Join-Path $src ($f.BaseName + '.jpg')
  Remove-Item $f.FullName -Confirm:$false
  $bmp.Save($out, $codec, $ep); $bmp.Dispose()
  "{0} {1}x{2} {3}KB" -f $f.BaseName, $w, $h, [int]((Get-Item $out).Length / 1KB)
}
