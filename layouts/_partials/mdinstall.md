{{- $g := index hugo.Data.games .Params.game -}}{{- $os := .Params.os -}}{{- $osn := partial "osname.html" $os -}}{{- $exe := index $g.exe $os -}}
{{ if eq (index $g.systems $os) "built" }}{{ T "i_warn" (dict "os" $osn "issues" (partial "issues.html" $g)) }}

{{ end }}{{ if eq (index $g.systems $os) "starts" }}{{ T "i_note_starts" (dict "issues" (partial "issues.html" $g)) }}

{{ end }}{{ if and (eq $os "windows") (eq (index $g.systems $os) "played") }}{{ T "i_note_windows" (dict "issues" (partial "issues.html" $g)) }}

{{ end }}{{ if eq (index $g.systems $os) "untested" }}{{ T "i_warn_untested" (dict "os" $osn "issues" (partial "issues.html" $g)) }}

{{ end }}## 1. {{ T "i_s1" }}

{{ with index $g.live.assets $os }}{{ .url }} ({{ T "unit_mb" (dict "n" .size) }})

{{ end }}{{ T "i_s1_text" (dict "folder" (partial "gname.html" $g)) }}{{ if eq $os "windows" }} {{ T "i_s1_win" (dict "folder" (replace (partial "gname.html" $g) ":" "")) }}{{ end }}

## 2. {{ T "i_s2" }}

{{ with $g.image.warning }}{{ partial "gt.html" . | plainify }}

{{ end }}{{ T "g_disc" }} {{ delimit (partial "discs.html" $g) ", " }}. {{ T "i_s2_text" (dict "serial" $g.serial "image" (partial "image.html" $g)) }}{{ with $g.image.note }} {{ partial "gt.html" . | plainify }}{{ end }} {{ T "i_s2_how" }}

## 3. {{ T "i_s3" }}

{{ if eq $os "macos" }}{{ T "i_s3_mac" }}
{{ range $g.tools.macos }}
```bash
{{ . }}
```
{{ end }}{{ else if eq $os "windows" }}{{ T "i_s3_win" }}
{{ else }}{{ T "i_s3_linux" }} {{ delimit $g.tools.linux ", " }}

Ubuntu 24.04:

```bash
{{ partial "ubuntu.html" . }}
```
{{ end }}
## 4. {{ T "i_s4" }}

1. {{ T "i_s4_open" (dict "exe" $exe) }}
2. {{ T "i_s4_bios" }}
3. {{ T "i_s4_disc" }}
4. {{ if $g.build.time }}{{ T "i_s4_go" (dict "time" (partial "gt.html" $g.build.time | plainify)) }}{{ else }}{{ T "i_s4_go_nt" }}{{ end }}
5. {{ T "i_s4_after" (dict "button" (delimit $g.after_build "**, **")) }}

{{ T "i_saves" (dict "saves" $g.saves) }}
