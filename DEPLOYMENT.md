# MILEBAH production deployment

The redesign is built as a Next.js static export in `out/` and deployed to the `milebah` Cloudflare Worker only after the export checks pass.

The GitHub Actions workflow uses the repository Actions secret `CLOUDFLARE_API_TOKEN`. The token must have permission to edit Workers Scripts in the MILEBAH Cloudflare account. The account ID is configured in the workflow; do not commit credentials.

A successful build alone does not mean the production site has been deployed. Confirm the deployment step and inspect the live site after each release.
