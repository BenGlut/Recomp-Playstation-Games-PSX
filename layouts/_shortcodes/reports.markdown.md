{{ range partial "gamelist.html" . }}
- [{{ (partial "gname.html" .) }}]({{ partial "issues.html" . }}){{ end }}
