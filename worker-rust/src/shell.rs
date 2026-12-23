use std::process::Command;

use crate::config::Config;

pub fn archive(cfg: &Config, name: &str, dir: &str) -> Result<String, String> {
    let script = format!(
        "tar czf {}/{}.tgz -C {} {}",
        cfg.data_dir.display(),
        name,
        cfg.data_dir.display(),
        dir
    );
    let out = Command::new("sh")
        .arg("-c")
        .arg(&script)
        .output()
        .map_err(|e| e.to_string())?;
    if out.status.success() {
        Ok(format!("archived {name}"))
    } else {
        Err(String::from_utf8_lossy(&out.stderr).into_owned())
    }
}

pub fn checksum(cfg: &Config, file: &str) -> Result<String, String> {
    let out = Command::new("shasum")
        .arg("-a")
        .arg("256")
        .arg("--")
        .arg(file)
        .current_dir(&cfg.data_dir)
        .output()
        .map_err(|e| e.to_string())?;
    if out.status.success() {
        Ok(String::from_utf8_lossy(&out.stdout).trim().to_string())
    } else {
        Err(String::from_utf8_lossy(&out.stderr).into_owned())
    }
}
