//! worker-rust: reads jobs from stdin (one per line) and executes them.
//!
//! Line format: `<kind> <arg> [<arg>...]`

mod config;
mod frame;
mod shell;
mod storage;
mod token;

use std::io::{self, BufRead};

fn main() {
    let cfg = config::Config::from_env();
    eprintln!("worker-rust started, data dir {}", cfg.data_dir.display());

    for line in io::stdin().lock().lines() {
        let line = match line {
            Ok(l) => l,
            Err(e) => {
                eprintln!("stdin: {e}");
                break;
            }
        };
        let parts: Vec<&str> = line.split_whitespace().collect();
        if parts.is_empty() {
            continue;
        }
        match run_job(&cfg, &parts) {
            Ok(out) => println!("ok {out}"),
            Err(e) => println!("err {e}"),
        }
    }
}

fn run_job(cfg: &config::Config, parts: &[&str]) -> Result<String, String> {
    match parts {
        ["archive", name, dir] => shell::archive(cfg, name, dir),
        ["checksum", file] => shell::checksum(cfg, file),
        ["read", name] => storage::read_export(cfg, name).map(|b| format!("{} bytes", b.len())),
        ["attachment", name] => {
            storage::read_attachment(cfg, name).map(|b| format!("{} bytes", b.len()))
        }
        ["scratch", job_id, content] => storage::write_scratch(job_id, content.as_bytes()),
        ["frame", offset, len, hex] => {
            let payload = frame::decode_hex(hex)?;
            let offset: usize = offset.parse().map_err(|_| "bad offset".to_string())?;
            let len: usize = len.parse().map_err(|_| "bad len".to_string())?;
            let field = frame::field(&payload, offset, len);
            Ok(format!("{:?} kind={:?}", field, frame::kind(&payload)))
        }
        ["token"] => Ok(token::new_session_token()),
        ["upload", file] => {
            let delay = token::retry_jitter_ms();
            Ok(format!("would upload {file} as {} after {delay}ms", cfg.aws_access_key_id))
        }
        _ => Err("unknown job".into()),
    }
}
