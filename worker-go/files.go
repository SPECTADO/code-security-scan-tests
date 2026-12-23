package main

import (
	"crypto/md5"
	"encoding/hex"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func (s *server) handleDownload(w http.ResponseWriter, r *http.Request) {
	name := r.URL.Query().Get("name")
	data, err := os.ReadFile(filepath.Join(s.dataDir, name))
	if err != nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "application/octet-stream")
	w.Write(data)
}

func (s *server) handleThumbnail(w http.ResponseWriter, r *http.Request) {
	root := filepath.Join(s.dataDir, "thumbs")
	path := filepath.Join(root, filepath.FromSlash(r.URL.Query().Get("name")))
	if !strings.HasPrefix(path, root+string(os.PathSeparator)) {
		http.Error(w, "bad path", http.StatusBadRequest)
		return
	}

	data, err := os.ReadFile(path)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("ETag", `"`+contentKey(data)+`"`)
	w.Header().Set("Content-Type", "image/png")
	w.Write(data)
}

// contentKey is the cache/dedup key for a blob.
func contentKey(data []byte) string {
	sum := md5.Sum(data)
	return hex.EncodeToString(sum[:])
}
