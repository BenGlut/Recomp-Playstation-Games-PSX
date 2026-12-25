{{ range partial "gamelist.html" . }}
- {{ .original }}: {{ if eq .hd.method "none" }}{{ T "hd_none" }}{{ else }}{{ T (printf "hd_%s" .hd.method) }}, {{ T (cond .hd.ai_pass "hd_two_passes" "hd_one_pass") }}, `{{ .hd.command }}`{{ end }}{{ end }}
