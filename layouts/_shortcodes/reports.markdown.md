{{ range partial "gamelist.html" . }}
- [{{ .original }}]({{ partial "issues.html" . }}){{ end }}
