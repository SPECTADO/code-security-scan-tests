use std::fs;
use std::io::Write;
use std::os::unix::fs::OpenOptionsExt;

use crate::config::Config;

pub fn read_export(cfg: &Config, name: &str) -> Result<Vec<u8>, String> {
    let path = cfg.data_dir.join("exports").join(name);
    fs::read(&path).map_err(|e| format!("{}: {e}", path.display()))
}

pub fn read_attachment(cfg: &Config, name: &str) -> Result<Vec<u8>, String> {
    let root = cfg
        .data_dir
        .join("attachments")
        .canonicalize()
        .map_err(|e| e.to_string())?;
    let path = root.join(name).canonicalize().map_err(|e| e.to_string())?;
    if !path.starts_with(&root) {
        return Err("path escapes attachment root".into());
    }
    fs::read(&path).map_err(|e| e.to_string())
}

pub fn write_scratch(job_id: &str, content: &[u8]) -> Result<String, String> {
    let path = format!("/tmp/worker-job-{job_id}.tmp");
    let mut f = fs::OpenOptions::new()
        .write(true)
        .create(true)
        .truncate(true)
        .mode(0o666)
        .open(&path)
        .map_err(|e| e.to_string())?;
    f.write_all(content).map_err(|e| e.to_string())?;
    Ok(path)
}
