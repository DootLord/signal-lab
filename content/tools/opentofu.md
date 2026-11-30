---
license: MPL-2.0
language: Go
---

## Features
- Terraform-compatible: Reads existing HCL, state files, providers and modules.
- State encryption: Encrypt state and plan files client-side, with keys from KMS services or a passphrase.
- Provider for_each: Create one provider configuration per region or account from a map.
- Early evaluation: Use variables and locals in backend configuration and module sources.
- S3 locking: Native state locking on S3 without a DynamoDB table.
- Testing: `tofu test` with mock providers and overrides.
- Open registry: Its own provider and module registry, plus OCI registry support.

## Strengths
- Run by the Linux Foundation under MPL-2.0, so the licence can't be changed by one company.
- For most projects, switching is just installing `tofu` and running `tofu init`.
- Ships features Terraform users had requested for years.
- Regular releases with long support windows for each series.

## Watch out for
- New Terraform features after the fork don't automatically come over, and the two are slowly diverging.
- Using OpenTofu-only features (like state encryption) makes it harder to go back to Terraform.
- HCP Terraform and Terraform Enterprise workflows don't apply; look at Spacelift, env0, Scalr or Atlantis instead.
- Check that every provider you use is published in the OpenTofu registry (almost all are).

## Alternatives
- Terraform: The original, now under HashiCorp's BSL licence.
- Pulumi: Infrastructure as code in TypeScript, Python, Go and other general-purpose languages.
- AWS CDK or CloudFormation: If you only target AWS.

## In depth
### Switching an existing project

```bash
brew install opentofu        # other installers: opentofu.org/docs/intro/install
cd infra/
tofu init                    # re-downloads providers from the OpenTofu registry
tofu plan                    # should show no changes
```

Back up your state before the first `tofu apply`.

### Encrypting state

```hcl
terraform {
  encryption {
    key_provider "pbkdf2" "main" {
      passphrase = var.state_passphrase
    }
    method "aes_gcm" "main" {
      keys = key_provider.pbkdf2.main
    }
    state {
      method = method.aes_gcm.main
    }
  }
}
```

Use a KMS key provider (AWS, GCP, OpenBao) for real projects rather than a passphrase.

### Good to know
- `.tofu` files take precedence over `.tf` files with the same name, so you can keep Terraform and OpenTofu variants side by side.
- Most CI actions and pre-commit hooks for Terraform have an OpenTofu equivalent.
