{{ range partial "hdtex.html" . }}{{ $g := index hugo.Data.games .game }}
- {{ T .name }} ({{ $g.original }}): {{ div .w 4 }} × {{ div .h 4 }} → {{ .w }} × {{ .h }}{{ if .test }}. {{ T "hdp_l_test" }}{{ end }}{{ end }}
