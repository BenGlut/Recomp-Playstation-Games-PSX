{{- $g := index hugo.Data.games .Params.game -}}
{{ partial "gt.html" $g.summary | plainify }}{{ with $g.image.warning }}

{{ partial "gt.html" . | plainify }}{{ end }}

- {{ T "plate_serial" }}: {{ $g.serial }}, {{ partial "gt.html" $g.region | plainify }}, {{ partial "image.html" $g }}
{{ $l := slice }}{{ range $g.languages }}{{ $l = $l | append (T (printf "in_%s" .)) }}{{ end }}- {{ T "g_langs" }} {{ delimit $l ", " }}
- {{ T "g_disc" }} {{ delimit (partial "discs.html" $g) ", " }}
- {{ T "plate_version" }}: {{ or $g.live.version (T "plate_soon") }}{{ with $g.live.date }} ({{ . }}){{ end }}
{{ range slice "macos" "windows" "linux" }}{{ $os := . }}- {{ partial "osname.html" . }}: {{ T (printf "sys_%s" (index $g.systems .)) }}{{ with site.GetPage (printf "/games/%s/install/%s" $g.id .) }}, [{{ T "cta_install" }}]({{ .Permalink }}){{ end }}
{{ end }}- {{ T "g_repo" }}: https://github.com/{{ $g.repo }}

## {{ T "g_play" }}

1. {{ T "i_s2_text" (dict "serial" $g.serial "image" (partial "image.html" $g)) }}
2. {{ T "p_pick" }}
3. {{ T "i_s4_disc" }}
4. {{ T "p_pad" }} {{ T "p_keys" }}

## {{ T "g_adds" }}
{{ range $g.adds }}
- {{ partial "gt.html" .text | plainify }}{{ end }}
{{ with $g.mods }}
## {{ T "g_mods" }}
{{ range . }}
- {{ .name }}{{ with .since }} ({{ . }}){{ end }}: {{ partial "gt.html" .text | plainify }}{{ end }}
{{ end }}{{ if ne $g.hd.method "none" }}
## {{ T "g_hd" }}

{{ with $g.hd.warning }}{{ partial "gt.html" . | plainify }}

{{ end }}{{ if eq $g.hd.method "switch" }}{{ T "hd_switch_how" (dict "name" $g.hd.switch) }}

{{ end }}{{ T "hd_run" }} `{{ $g.hd.command }}`
{{ end }}
## {{ T "g_status" }}
{{ range $g.status }}
- {{ partial "gt.html" .area | plainify }}: {{ partial "gt.html" .state | plainify }}{{ end }}
{{ with $g.known_issues }}
## {{ T "g_issues" }}
{{ range . }}
- {{ partial "gt.html" .text | plainify }}{{ end }}
{{ end -}}
