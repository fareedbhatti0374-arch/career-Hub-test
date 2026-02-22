$ErrorActionPreference = "Stop"

$flutterZipPath = "$env:USERPROFILE\Downloads\flutter_sdk.zip"
$flutterDestPath = "C:\src"
$flutterUrl = "https://storage.googleapis.com/flutter_infra_release/releases/stable/windows/flutter_windows_3.41.2-stable.zip"

Write-Host "Downloading Flutter SDK..."
Invoke-WebRequest -Uri $flutterUrl -OutFile $flutterZipPath -UseBasicParsing

Write-Host "Creating destination directory: $flutterDestPath"
if (-Not (Test-Path $flutterDestPath)) {
    New-Item -ItemType Directory -Path $flutterDestPath | Out-Null
}

Write-Host "Extracting Flutter SDK (This will take a few minutes)..."
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::ExtractToDirectory($flutterZipPath, $flutterDestPath)

Write-Host "Updating PATH environment variable..."
$oldPath = [Environment]::GetEnvironmentVariable("Path", "User")
$newPathDir = "C:\src\flutter\bin"

if (-not ($oldPath -split ';' -contains $newPathDir)) {
    $newPath = $oldPath + ";" + $newPathDir
    [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
    Write-Host "Successfully added $newPathDir to user PATH."
} else {
    Write-Host "Flutter bin is already in PATH."
}

Write-Host "Cleaning up zip file..."
Remove-Item $flutterZipPath

Write-Host "Setup complete! Please restart your terminal/IDE for the PATH changes to take effect."
