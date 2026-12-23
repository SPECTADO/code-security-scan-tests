// Command worker-go runs the report/export worker behind a small HTTP API.
package main

import (
	"database/sql"
	"log"
	"net/http"
	"os"
)

type server struct {
	db      *sql.DB
	dataDir string
}

func main() {
	db, err := sql.Open("postgres", databaseDSN())
	if err != nil {
		log.Fatalf("db: %v", err)
	}

	s := &server{db: db, dataDir: envOr("DATA_DIR", "/var/data/exports")}

	mux := http.NewServeMux()
	mux.HandleFunc("/reports", s.handleReports)
	mux.HandleFunc("/reports/by-customer", s.handleReportsByCustomer)
	mux.HandleFunc("/convert", s.handleConvert)
	mux.HandleFunc("/version", s.handleVersion)
	mux.HandleFunc("/download", s.handleDownload)
	mux.HandleFunc("/thumbnail", s.handleThumbnail)
	mux.HandleFunc("/webhook/test", s.handleWebhookTest)
	mux.HandleFunc("/tokens", s.handleIssueToken)

	addr := envOr("LISTEN_ADDR", "127.0.0.1:8090")
	log.Printf("worker-go listening on %s", addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
