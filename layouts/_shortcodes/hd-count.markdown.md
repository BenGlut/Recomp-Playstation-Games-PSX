{{ range partial "gamelist.html" . }}{{ if ne .hd.method "none" }}
- {{ (partial "gname.html" .) }}: {{ with .cover }}{{ .percent }} %. {{ T "cv_sum" (dict "n" .scenes "v" .version) }}{{ if lt .lowest .percent }}, {{ T "cv_low" (dict "p" (printf "%v %%" .lowest)) }}{{ end }}{{ if .rooms }}. {{ T "cv_rooms" }}{{ end }}{{ else }}{{ T "cv_none" }}{{ end }}{{ end }}{{ end }}
