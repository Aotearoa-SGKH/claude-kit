# Make one ZIP per skill for uploading to the Claude app (Customize -> Skills -> Upload).
# Each ZIP holds the skill's folder at the top, with forward-slash paths (Windows'
# Compress-Archive writes backslashes, which other systems can reject).
#   powershell -File scripts\zip-skills.ps1      -> dist\<skill>.zip
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root "dist"
New-Item -ItemType Directory -Force $out | Out-Null
Get-ChildItem (Join-Path $root "plugins\*\skills\*") -Directory | ForEach-Object {
  $skill = $_
  $zipPath = Join-Path $out ($skill.Name + ".zip")
  if (Test-Path $zipPath) { Remove-Item $zipPath -Confirm:$false }
  $zip = [System.IO.Compression.ZipFile]::Open($zipPath, 'Create')
  try {
    Get-ChildItem $skill.FullName -Recurse -File | ForEach-Object {
      $rel = $skill.Name + "/" + $_.FullName.Substring($skill.FullName.Length + 1).Replace('\', '/')
      [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel) | Out-Null
    }
  } finally { $zip.Dispose() }
  Write-Output "made $zipPath"
}
