$code = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class ImageProcessor {
    public static void RemoveWhite(string path, string outPath) {
        Bitmap bmp = new Bitmap(path);
        Bitmap newBmp = new Bitmap(bmp.Width, bmp.Height, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(newBmp)) {
            g.DrawImage(bmp, 0, 0);
        }
        
        Rectangle rect = new Rectangle(0, 0, newBmp.Width, newBmp.Height);
        BitmapData bmpData = newBmp.LockBits(rect, ImageLockMode.ReadWrite, newBmp.PixelFormat);
        IntPtr ptr = bmpData.Scan0;
        int bytes = Math.Abs(bmpData.Stride) * newBmp.Height;
        byte[] rgbValues = new byte[bytes];
        Marshal.Copy(ptr, rgbValues, 0, bytes);
        
        for (int i = 0; i < rgbValues.Length; i += 4) {
            byte b = rgbValues[i];
            byte g = rgbValues[i+1];
            byte r = rgbValues[i+2];
            byte a = rgbValues[i+3];
            
            // Если пиксель светлый (близок к белому), делаем прозрачным
            if (r > 240 && g > 240 && b > 240) {
                rgbValues[i+3] = 0; // Alpha = 0
            }
        }
        
        Marshal.Copy(rgbValues, 0, ptr, bytes);
        newBmp.UnlockBits(bmpData);
        newBmp.Save(outPath, ImageFormat.Png);
        bmp.Dispose();
        newBmp.Dispose();
    }
}
"@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing

$dir = "d:\Antigravity\AI-2026\dress_up_game\assets"
$images = Get-ChildItem -Path $dir -Filter "*.png"

foreach ($img in $images) {
    if ($img.Name -match "\.out\.png$") { continue }
    $outPath = $img.FullName + ".out.png"
    try {
        [ImageProcessor]::RemoveWhite($img.FullName, $outPath)
        Remove-Item $img.FullName -Force
        Rename-Item $outPath $img.Name
        Write-Host "Processed $($img.Name)"
    } catch {
        Write-Error "Failed to process $($img.Name): $($_.Exception.Message)"
    }
}
