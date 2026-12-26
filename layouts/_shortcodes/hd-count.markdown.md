{{ range partial "gamelist.html" . }}{{ if ne .hd.method "none" }}
- {{ .original }}: {{ with .cover }}{{ .percent }} %. {{ T "cv_sum" (dict "n" .scenes "v" .version) }}{{ if lt .lowest .percent }}, {{ T "cv_low" (dict "p" (printf "%v %%" .lowest)) }}{{ end }}{{ else }}{{ T "cv_none" }}{{ end }}{{ end }}{{ end }}
