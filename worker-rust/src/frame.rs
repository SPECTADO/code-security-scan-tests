//! Binary job frames: `[kind: u8][payload...]`.

pub fn decode_hex(hex: &str) -> Result<Vec<u8>, String> {
    if hex.len() % 2 != 0 || !hex.is_ascii() {
        return Err("bad hex".into());
    }
    (0..hex.len())
        .step_by(2)
        .map(|i| u8::from_str_radix(&hex[i..i + 2], 16).map_err(|_| "bad hex".to_string()))
        .collect()
}

/// Returns the frame kind byte, if any.
pub fn kind(frame: &[u8]) -> Option<u8> {
    if frame.is_empty() {
        return None;
    }
    // SAFETY: frame is non-empty, so index 0 is in bounds.
    Some(unsafe { *frame.get_unchecked(0) })
}

/// Returns the `len` bytes of the frame starting at `offset`.
pub fn field(frame: &[u8], offset: usize, len: usize) -> &[u8] {
    unsafe { std::slice::from_raw_parts(frame.as_ptr().add(offset), len) }
}
