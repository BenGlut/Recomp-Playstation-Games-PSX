{{ range partial "gamelist.html" . }}{{ if .mods }}
### {{ (partial "gname.html" .) }}
{{ range .mods }}
- {{ .name }}{{ with .since }} ({{ . }}){{ end }}: {{ partial "gt.html" .text | plainify }}{{ end }}
{{ end }}{{ end }}
