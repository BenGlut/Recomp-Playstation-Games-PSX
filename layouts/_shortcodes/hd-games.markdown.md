{{ range partial "gamelist.html" . }}
- {{ .original }}: {{ if eq .hd.method "none" }}{{ T "hdp_g_none" }}{{ else }}{{ if .hd.ai_pass }}DualPass HD{{ else }}{{ T "hd_one_pass" }}{{ end }}. {{ T (printf "hd_%s" .hd.method) }}, {{ partial "gt.html" .hd.time | plainify }}{{ with .hd.size }}, {{ partial "gt.html" . | plainify }}{{ end }}. `{{ .hd.command }}`{{ end }}{{ end }}
