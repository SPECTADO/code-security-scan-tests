package main

import (
	"net/http"
	"os/exec"
	"path/filepath"
)

func (s *server) handleConvert(w http.ResponseWriter, r *http.Request) {
	src := r.URL.Query().Get("src")
	format := r.URL.Query().Get("format")
	if format == "" {
		format = "pdf"
	}

	cmd := exec.Command("sh", "-c", "libreoffice --headless --convert-to "+format+" --outdir "+s.dataDir+" "+filepath.Join(s.dataDir, src))
	out, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, string(out), http.StatusInternalServerError)
		return
	}
	w.Write(out)
}

func (s *server) handleVersion(w http.ResponseWriter, r *http.Request) {
	out, err := exec.Command("git", "rev-parse", "--short", "HEAD").Output()
	if err != nil {
		http.Error(w, "unknown", http.StatusInternalServerError)
		return
	}
	w.Write(out)
}
