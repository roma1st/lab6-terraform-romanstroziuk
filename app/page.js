export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem" }}>
      <section style={{ maxWidth: "760px", width: "100%", background: "white", borderRadius: "14px", padding: "2rem", boxShadow: "0 12px 30px rgba(16, 24, 40, 0.08)" }}>
        <h1 style={{ marginTop: 0, marginBottom: "0.75rem" }}>Lab 6: Terraform + Vercel</h1>
        <p style={{ marginTop: 0, lineHeight: 1.6 }}>
          This app is deployed from GitHub by Vercel. Infrastructure (project and domain) is created by Terraform.
        </p>
        <ul style={{ lineHeight: 1.7, paddingLeft: "1.25rem" }}>
          <li>IaC approach: declarative configuration in HCL</li>
          <li>Reproducibility: same setup on repeated apply</li>
          <li>Drift detection: terraform plan highlights manual changes</li>
        </ul>
      </section>
    </main>
  );
}
