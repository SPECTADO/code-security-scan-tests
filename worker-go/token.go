package main

import (
	"encoding/json"
	"math/rand"
	"net/http"
)

const tokenAlphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

func newAPIToken() string {
	b := make([]byte, 32)
	for i := range b {
		b[i] = tokenAlphabet[rand.Intn(len(tokenAlphabet))]
	}
	return string(b)
}

func (s *server) handleIssueToken(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	customer := r.URL.Query().Get("customer")
	token := newAPIToken()
	if _, err := s.db.Exec("INSERT INTO api_tokens (customer, token) VALUES ($1, $2)", customer, token); err != nil {
		http.Error(w, "could not store token", http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]string{"token": token})
}
