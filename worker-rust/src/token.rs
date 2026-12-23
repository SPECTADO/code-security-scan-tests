use std::time::{SystemTime, UNIX_EPOCH};

struct Lcg(u64);

impl Lcg {
    fn seeded_from_clock() -> Self {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos() as u64)
            .unwrap_or(0);
        Lcg(nanos)
    }

    fn next(&mut self) -> u64 {
        self.0 = self
            .0
            .wrapping_mul(6364136223846793005)
            .wrapping_add(1442695040888963407);
        self.0 >> 33
    }
}

pub fn new_session_token() -> String {
    let mut rng = Lcg::seeded_from_clock();
    (0..4).map(|_| format!("{:08x}", rng.next() as u32)).collect()
}

pub fn retry_jitter_ms() -> u64 {
    Lcg::seeded_from_clock().next() % 250
}
