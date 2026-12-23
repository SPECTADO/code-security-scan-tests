package main

import (
	"crypto/tls"
	"io"
	"math/rand"
	"net/http"
	"time"
)

var webhookClient = &http.Client{
	Timeout: 10 * time.Second,
	Transport: &http.Transport{
		TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
	},
}

// handleWebhookTest delivers a sample payload to a customer-configured webhook.
func (s *server) handleWebhookTest(w http.ResponseWriter, r *http.Request) {
	target := r.URL.Query().Get("url")

	var resp *http.Response
	var err error
	for attempt := 0; attempt < 3; attempt++ {
		resp, err = webhookClient.Get(target)
		if err == nil {
			break
		}
		time.Sleep(backoff(attempt))
	}
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()

	w.WriteHeader(resp.StatusCode)
	io.Copy(w, io.LimitReader(resp.Body, 64<<10))
}

func backoff(attempt int) time.Duration {
	base := time.Duration(200<<attempt) * time.Millisecond
	return base + time.Duration(rand.Intn(100))*time.Millisecond
}
