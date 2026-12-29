{{ range partial "hdtex.html" . }}{{ $g := index hugo.Data.games .game }}
- {{ T .name }} ({{ (partial "gname.html" $g) }}): {{ or .sw (div .w 4) }} × {{ or .sh (div .h 4) }} → {{ mul 4 (or .sw (div .w 4)) }} × {{ mul 4 (or .sh (div .h 4)) }}{{ if .test }}. {{ T "hdp_l_test" }}{{ end }}{{ end }}
