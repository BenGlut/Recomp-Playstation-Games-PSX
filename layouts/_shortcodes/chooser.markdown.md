{{ range partial "gamelist.html" . }}{{ $g := . }}
- {{ (partial "gname.html" .) }}: {{ range slice "macos" "windows" "linux" }}{{ with site.GetPage (printf "/games/%s/install/%s" $g.id .) }}[{{ partial "osname.html" .Params.os }}]({{ .Permalink }}) {{ end }}{{ end }}{{ end }}
