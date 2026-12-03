param(
 [Parameter(Mandatory=$true)][string]$Archive,
 [Parameter(Mandatory=$true)][string]$Original,
 [Parameter(Mandatory=$true)][string]$Copy,
 [Parameter(Mandatory=$true)][string]$Output
)
$ErrorActionPreference='Stop'
# Reads one exact source archive, original tracked content and copied UI files.
# Writes hashes/paths only. No environment files, credentials or Git history.
function Get-BytesHash([byte[]]$Value) {
 return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($Value)).ToLowerInvariant()
}
function Get-ComparableHash([byte[]]$Value) {
 if(-not $Value.Contains([byte]0)) {
  try {
   $text=[Text.UTF8Encoding]::new($false,$true).GetString($Value).Replace("`r`n","`n")
   return Get-BytesHash ([Text.Encoding]::UTF8.GetBytes($text))
  } catch [Text.DecoderFallbackException] { }
 }
 return Get-BytesHash $Value
}
function Read-ZipBytes($Entry) {
 $stream=$Entry.Open();$buffer=[IO.MemoryStream]::new()
 try {$stream.CopyTo($buffer);return ,$buffer.ToArray()} finally {$stream.Dispose();$buffer.Dispose()}
}
$archivePath=[IO.Path]::GetFullPath($Archive)
$originalPath=[IO.Path]::GetFullPath($Original)
$copyPath=[IO.Path]::GetFullPath($Copy)
$outputPath=[IO.Path]::GetFullPath($Output)
$archiveHash=(Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash.ToLowerInvariant()
if($archiveHash -ne '15e9bb6eadb2b92ea481b36f334027f07b9d0e58afc11d69df93f32d7e89b220') {throw 'Archive SHA256 differs from the verified source backup'}
# git archive stores its full commit ID as the final 40-byte ZIP comment.
# Read it from the already SHA256-pinned archive, without touching Git refs.
$footer=[byte[]]::new(40);$archiveStream=[IO.File]::OpenRead($archivePath)
try {$archiveStream.Position=$archiveStream.Length-40;$archiveStream.ReadExactly($footer)} finally {$archiveStream.Dispose()}
$sourceCommit=[Text.Encoding]::ASCII.GetString($footer)
if($sourceCommit -notmatch '^701d1b4[a-f0-9]{33}$') {throw 'Cannot identify the archived source commit'}
$differences=[Collections.Generic.List[object]]::new()
$uiFiles=[Collections.Generic.List[object]]::new()
$zip=[IO.Compression.ZipFile]::OpenRead($archivePath)
try {
 $entries=@{}
 foreach($entry in $zip.Entries) {
  if($entry.Name -eq '') {continue}
  $entries[$entry.FullName]=$entry
  $upstream=Read-ZipBytes $entry
  $sourcePath=Join-Path $originalPath $entry.FullName
  if(-not [IO.File]::Exists($sourcePath)) {$differences.Add(@{path=$entry.FullName;status='missing'})}
  elseif((Get-ComparableHash ([IO.File]::ReadAllBytes($sourcePath))) -ne (Get-ComparableHash $upstream)) {$differences.Add(@{path=$entry.FullName;status='modified'})}
 }
 $scope=@('src/components/bike-buyer','src/content','data/bike-buyer','public/bike-buyer')
 $files=@(foreach($folder in $scope) {Get-ChildItem -LiteralPath (Join-Path $copyPath $folder) -File -Recurse})
 $files+=@(foreach($file in @('src/app/globals.css','src/app/bike-buyer.css')) {Get-Item -LiteralPath (Join-Path $copyPath $file)})
 foreach($file in ($files | Sort-Object FullName)) {
  $relative=[IO.Path]::GetRelativePath($copyPath,$file.FullName).Replace('\','/')
  $value=[IO.File]::ReadAllBytes($file.FullName)
  $copyHash=Get-BytesHash $value
  $sourceHash=$null
  if(-not $entries.ContainsKey($relative)) {$status='added-adapter'}
  else {
   $upstream=Read-ZipBytes $entries[$relative]
   $sourceHash=Get-BytesHash $upstream
   $status=if($copyHash -eq $sourceHash) {'identical'} elseif((Get-ComparableHash $value) -eq (Get-ComparableHash $upstream)) {'line-endings-only'} else {'modified'}
  }
  $uiFiles.Add([ordered]@{path=$relative;status=$status;bytes=$value.Length;source_sha256=$sourceHash;copy_sha256=$copyHash})
 }
 $counts=[ordered]@{}
 foreach($kind in @('identical','line-endings-only','modified','added-adapter')) {$counts[$kind]=@($uiFiles | Where-Object {$_.status -eq $kind}).Count}
 $result=[ordered]@{
  source_repository='https://github.com/modak47/motorcycle-cms';source_commit=$sourceCommit
  backup=[ordered]@{file=[IO.Path]::GetFileName($archivePath);sha256=$archiveHash;kind='Git archive of one exact commit; not a full-history backup';tracked_files=$entries.Count}
  copy_repository='https://github.com/modak47/dealer-os';copy_base_commit='782c5545f973bdf2bcdf19c2f102707d9ba667b4'
  copy_branch='codex/bikebuyer-standalone-production-20261203';copy_directory='apps/bikebuyer-uk'
  original_tracked_content_comparison=[ordered]@{text_line_endings_normalized=$true;differences=$differences.ToArray()}
  ui_scope=@('src/components/bike-buyer/**','src/content/**','data/bike-buyer/**','public/bike-buyer/**','src/app/globals.css','src/app/bike-buyer.css')
  ui_file_counts=$counts;ui_files=$uiFiles.ToArray()
 }
 [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($outputPath)) | Out-Null
 [IO.File]::WriteAllText($outputPath,($result | ConvertTo-Json -Depth 8)+"`n",[Text.UTF8Encoding]::new($false))
 [ordered]@{source_commit=$sourceCommit;backup_sha256=$archiveHash;original_differences=$differences.ToArray();ui_file_counts=$counts;changed_ui_files=@($uiFiles | Where-Object {$_.status -in @('modified','added-adapter')} | ForEach-Object {$_.path})} | ConvertTo-Json -Depth 6
} finally {$zip.Dispose()}
