output "vercel_project_id" {
  description = "Created Vercel project ID"
  value       = vercel_project.lab_deployment.id
}

output "vercel_domain" {
  description = "Assigned Vercel domain"
  value       = vercel_project_domain.custom_domain.domain
}
