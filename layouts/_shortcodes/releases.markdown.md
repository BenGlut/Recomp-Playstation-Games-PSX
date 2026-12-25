{{ range hugo.Data.site.releases }}
- {{ .game }} {{ .version }} ({{ .date }}): {{ .url }}{{ end }}
