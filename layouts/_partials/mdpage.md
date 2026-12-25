{{- $m := partial "meta.html" . -}}
# {{ $m.title }}

> {{ $m.desc }}

{{ with .Params.game }}{{ if $.Params.os }}{{ partial "mdinstall.md" $ }}{{ else }}{{ partial "mdgame.md" $ }}{{ end }}{{ else }}{{ .RenderShortcodes }}{{ end }}
