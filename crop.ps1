Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile('C:\Users\COMPRAS-LUCAS\SCRIPT\landing_page\Reference.jpg')
$rect = New-Object System.Drawing.Rectangle 88, 136, 210, 210
$crop = $src.Clone($rect, $src.PixelFormat)
$crop.Save('C:\Users\COMPRAS-LUCAS\SCRIPT\landing_page\assets\novaris_logo.png', [System.Drawing.Imaging.ImageFormat]::Png)
$src.Dispose()
$crop.Dispose()
