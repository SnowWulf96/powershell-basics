$ErrorActionPreference = 'Stop'
$cases = ConvertFrom-Json -InputObject ([Console]::In.ReadToEnd())
$failures = [System.Collections.Generic.List[string]]::new()
$checkCount = 0
$temporaryRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar

foreach ($caseData in $cases) {
    $modes = if ($caseData.modes) { $caseData.modes } else { @('example','solution','starter') }
    foreach ($caseMode in $modes) {
        $practiceDirectory = Join-Path $temporaryRoot ('learning-powershell-' + [Guid]::NewGuid().ToString('N'))
        $originalLocation = Get-Location
        New-Item -ItemType Directory -Path $practiceDirectory | Out-Null
        try {
            Set-Location -LiteralPath $practiceDirectory
            & {
                param($caseRecord,$validationMode,$failureList)
                $validationStage = 'program'
                try {
                    $codeText = $caseRecord.$validationMode
                    $parseTokens = $null
                    $parseErrors = $null
                    [Management.Automation.Language.Parser]::ParseInput($codeText,[ref]$parseTokens,[ref]$parseErrors) | Out-Null
                    if ($parseErrors.Count) { throw ('Parser error: ' + ($parseErrors.Message -join '; ')) }
                    $__output__ = (. ([scriptblock]::Create($codeText)) | Out-String -Width 240).TrimEnd()
                    $validationStage = 'check'
                    if ($validationMode -ne 'example') {
                        . ([scriptblock]::Create($caseRecord.tests)) | Out-Null
                        if ($validationMode -eq 'solution' -and $null -ne $caseRecord.expectedOutput) {
                            $normalizedActual = ($__output__ -replace "`r`n?","`n").Trim()
                            $normalizedExpected = ([string]$caseRecord.expectedOutput -replace "`r`n?","`n").Trim()
                            if ($normalizedActual -cne $normalizedExpected) { throw "Demo output differs: [$normalizedActual] expected [$normalizedExpected]" }
                        }
                    }
                    if ($validationMode -in @('starter','counterexample')) { $failureList.Add($caseRecord.id + ': incorrect program unexpectedly passes') }
                } catch {
                    if ($validationMode -notin @('starter','counterexample') -or ($validationMode -eq 'counterexample' -and $validationStage -ne 'check')) {
                        $failureList.Add($caseRecord.id + ' ' + $validationMode + ': ' + $_.Exception.Message)
                    }
                }
            } $caseData $caseMode $failures
        } finally {
            Set-Location -LiteralPath $originalLocation.Path
            $resolvedPractice = [IO.Path]::GetFullPath($practiceDirectory)
            if (-not $resolvedPractice.StartsWith($temporaryRoot,[StringComparison]::OrdinalIgnoreCase) -or [IO.Path]::GetFileName($resolvedPractice) -notmatch '^learning-powershell-[a-f0-9]{32}$') {
                throw 'Refusing to clean an unexpected practice directory'
            }
            Get-Module | Where-Object { $_.Path -and $_.Path.StartsWith($resolvedPractice + [IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase) } | Remove-Module -Force
            Remove-Item -LiteralPath $resolvedPractice -Recurse -Force
        }
        $checkCount++
    }
}
if ($failures.Count) { throw ($failures -join "`n") }
Write-Output "$checkCount native PowerShell checks passed (examples, solutions, starters, references, and adversarial counterexamples)."
