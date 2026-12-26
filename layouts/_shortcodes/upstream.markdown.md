{{ with hugo.Data.site.upstream }}{{ T "up_count" (dict "n" .count) }}

{{ T "up_last" }}
{{ range .last }}
- {{ .title }}: {{ .url }}{{ end }}{{ end }}
