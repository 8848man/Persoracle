param(
  [int]$Port = 4173,
  [switch]$Open,
  [switch]$NoPrompt,
  [switch]$Check
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$EnvPath = Join-Path $ScriptDir ".env.local"
$EnvExamplePath = Join-Path $ScriptDir ".env.local.example"
$ServerPath = Join-Path $ScriptDir "server.js"
$Url = "http://127.0.0.1:$Port"

function Write-Step {
  param([string]$Message)
  Write-Host "[run] $Message"
}

function Read-EnvMap {
  param([string]$Path)
  $map = @{}
  if (-not (Test-Path -LiteralPath $Path)) {
    return $map
  }
  Get-Content -LiteralPath $Path -Encoding UTF8 | ForEach-Object {
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#")) {
      return
    }
    $index = $line.IndexOf("=")
    if ($index -le 0) {
      return
    }
    $key = $line.Substring(0, $index).Trim()
    $value = $line.Substring($index + 1).Trim()
    $map[$key] = $value
  }
  return $map
}

function Write-EnvMap {
  param(
    [string]$Path,
    [hashtable]$Map
  )
  $lines = @(
    "GEMINI_API_KEY=$($Map.GEMINI_API_KEY)",
    "GEMINI_MODEL=$($Map.GEMINI_MODEL)",
    "PERSORACLE_LOCAL_PORT=$($Map.PERSORACLE_LOCAL_PORT)"
  )
  Set-Content -LiteralPath $Path -Value $lines -Encoding UTF8
}

function Convert-SecureStringToPlainText {
  param([securestring]$SecureString)
  $bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecureString)
  try {
    return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
  } finally {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
  }
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js is required. Install Node.js, then run this script again."
}

if (-not (Test-Path -LiteralPath $ServerPath)) {
  throw "Missing local server: $ServerPath"
}

if (-not (Test-Path -LiteralPath $EnvPath)) {
  if (Test-Path -LiteralPath $EnvExamplePath) {
    Copy-Item -LiteralPath $EnvExamplePath -Destination $EnvPath
    Write-Step "Created MVP_v1\.env.local from the example template."
  } else {
    Write-EnvMap -Path $EnvPath -Map @{
      GEMINI_API_KEY = "replace_with_your_local_gemini_api_key"
      GEMINI_MODEL = "gemini-2.5-flash"
      PERSORACLE_LOCAL_PORT = $Port
    }
    Write-Step "Created MVP_v1\.env.local."
  }
}

$envMap = Read-EnvMap -Path $EnvPath
if (-not $envMap.ContainsKey("GEMINI_MODEL") -or -not $envMap.GEMINI_MODEL) {
  $envMap.GEMINI_MODEL = "gemini-2.5-flash"
}
$envMap.PERSORACLE_LOCAL_PORT = [string]$Port

$missingKey = -not $envMap.ContainsKey("GEMINI_API_KEY") -or
  -not $envMap.GEMINI_API_KEY -or
  $envMap.GEMINI_API_KEY -eq "replace_with_your_local_gemini_api_key"

if ($missingKey -and -not $NoPrompt) {
  Write-Host ""
  Write-Host "Gemini API key is not configured in MVP_v1\.env.local."
  $secureKey = Read-Host "Paste your Gemini API key to store it locally, or press Enter to run fallback-only mode" -AsSecureString
  $plainKey = Convert-SecureStringToPlainText $secureKey
  if ($plainKey.Trim()) {
    $envMap.GEMINI_API_KEY = $plainKey.Trim()
    $missingKey = $false
    Write-Step "Stored Gemini API key in ignored local env file."
  }
}

Write-EnvMap -Path $EnvPath -Map $envMap

if ($missingKey) {
  $env:GEMINI_API_KEY = ""
} else {
  $env:GEMINI_API_KEY = $envMap.GEMINI_API_KEY
}
$env:GEMINI_MODEL = $envMap.GEMINI_MODEL
$env:PERSORACLE_LOCAL_PORT = [string]$Port

Write-Host ""
Write-Host "Persoracle Signal Lab MVP v1"
Write-Step "URL: $Url"
Write-Step "Model: $($env:GEMINI_MODEL)"
Write-Step "Gemini key: $(if ($missingKey) { 'not configured; deterministic fallback remains available' } else { 'loaded from MVP_v1\.env.local' })"

if ($Check) {
  Write-Step "Check complete. Server was not started."
  exit 0
}

if ($Open) {
  Start-Process $Url
}

Write-Host ""
Write-Host "Starting local server. Press Ctrl+C to stop."
Push-Location $RepoRoot
try {
  & node "MVP_v1\server.js"
} finally {
  Pop-Location
}
