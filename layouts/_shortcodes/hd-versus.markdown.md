{{ range slice "hdp_v1" "hdp_v2" "hdp_v3" }}
- **{{ T (printf "%s_t" .) }}.** {{ T . }}{{ end }}
