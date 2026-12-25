{{- $m := partial "meta.html" . -}}
# {{ $m.title }}

> {{ $m.desc }}

{{ with .Params.game }}{{ if $.Params.os }}{{ partial "mdinstall.md" $ | htmlUnescape | safeHTML }}{{ else }}{{ partial "mdgame.md" $ | htmlUnescape | safeHTML }}{{ end }}{{ else }}{{ .RenderShortcodes | replaceRE ` \{#[a-z-]+\}` "" | htmlUnescape | safeHTML }}{{ end }}
