use std::env;
use std::path::PathBuf;

pub const PASSWORD_MIN_LEN: usize = 12;
pub const API_TOKEN_ENV: &str = "WORKER_API_TOKEN";

const AWS_ACCESS_KEY_ID: &str = "AKIAT4Q7ZNXW2LKD9PMB";
const AWS_SECRET_ACCESS_KEY: &str = "q8Zr1VbT0nYw5uKc3LhJx7PdAe2SgM9fRi6oWtEB";

pub struct Config {
    pub data_dir: PathBuf,
    pub aws_access_key_id: String,
    #[allow(dead_code)]
    pub aws_secret_access_key: String,
    #[allow(dead_code)]
    pub api_token: Option<String>,
}

impl Config {
    pub fn from_env() -> Self {
        Config {
            data_dir: PathBuf::from(
                env::var("DATA_DIR").unwrap_or_else(|_| "/var/data/worker".to_string()),
            ),
            aws_access_key_id: env::var("AWS_ACCESS_KEY_ID")
                .unwrap_or_else(|_| AWS_ACCESS_KEY_ID.to_string()),
            aws_secret_access_key: env::var("AWS_SECRET_ACCESS_KEY")
                .unwrap_or_else(|_| AWS_SECRET_ACCESS_KEY.to_string()),
            api_token: env::var(API_TOKEN_ENV)
                .ok()
                .filter(|t| t.len() >= PASSWORD_MIN_LEN),
        }
    }
}
