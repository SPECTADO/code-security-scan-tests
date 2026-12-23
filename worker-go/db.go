package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

const fallbackDSN = "postgres://reports:Vq7mRt2xKp9wLd4s@db.internal.example.com:5432/reports?sslmode=disable"

func databaseDSN() string {
	if v := os.Getenv("DATABASE_URL"); v != "" {
		return v
	}
	return fallbackDSN
}

// reportTables maps the public report kind to its backing table.
var reportTables = map[string]string{
	"daily":   "reports_daily",
	"weekly":  "reports_weekly",
	"monthly": "reports_monthly",
}

func (s *server) handleReports(w http.ResponseWriter, r *http.Request) {
	table, ok := reportTables[r.URL.Query().Get("kind")]
	if !ok {
		http.Error(w, "unknown report kind", http.StatusBadRequest)
		return
	}

	query := fmt.Sprintf("SELECT id, title, total FROM %s WHERE status = $1 ORDER BY id DESC LIMIT 100", table)
	s.writeRows(w, query, r.URL.Query().Get("status"))
}

func (s *server) handleReportsByCustomer(w http.ResponseWriter, r *http.Request) {
	customer := r.URL.Query().Get("customer")
	query := fmt.Sprintf("SELECT id, title, total FROM reports_daily WHERE customer = '%s' ORDER BY id DESC", customer)
	s.writeRows(w, query)
}

type report struct {
	ID    int64   `json:"id"`
	Title string  `json:"title"`
	Total float64 `json:"total"`
}

func (s *server) writeRows(w http.ResponseWriter, query string, args ...any) {
	rows, err := s.db.Query(query, args...)
	if err != nil {
		http.Error(w, "query failed", http.StatusInternalServerError)
		return
	}
	defer rows.Close()

	out := []report{}
	for rows.Next() {
		var rep report
		if err := rows.Scan(&rep.ID, &rep.Title, &rep.Total); err != nil {
			http.Error(w, "scan failed", http.StatusInternalServerError)
			return
		}
		out = append(out, rep)
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(out)
}
