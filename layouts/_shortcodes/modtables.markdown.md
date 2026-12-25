{{ range partial "gamelist.html" . }}{{ if .mods }}
### {{ .original }}
{{ range .mods }}
- {{ .name }}{{ with .since }} ({{ . }}){{ end }}: {{ partial "gt.html" .text | plainify }}{{ end }}
{{ end }}{{ end }}
