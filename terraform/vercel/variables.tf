variable "vercel_api_token" {
  description = "Vercel API token"
  type        = string
  sensitive   = true
}

variable "student_id" {
  description = "Student identifier for naming"
  type        = string
}

variable "github_repo" {
  description = "GitHub repository in format username/repo"
  type        = string
}
