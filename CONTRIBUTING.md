# Local App Development

1. Install `bun`: https://bun.sh/docs/installation
2. Run `bun install`
3. Login to the AWS account containing the visual regression S3 bucket
4. Run `nx dev app`
5. Application will be running at `http://localhost:8080`, and it will hot reload when you make changes.

# Local Validation

Before committing, run `bun lint` and `bun format` to apply lint fixes and formatting.

Validate the changes with `bun lint-check`, `bun format-check`, `bun tsc`, and `bunx nx affected --target=build,test`. Run only the package tests relevant to your changes when a full affected run is unnecessary.

Generated `action/dist` files do not need to be committed with source changes. Pull request checks build the action from source, and releases update them automatically.

# Releases

Releases use release-please and the built-in `GITHUB_TOKEN`. Merging changes into `main` creates or updates a release pull request containing the changelog, version, and generated action distribution. Review and merge that pull request to create the GitHub release, update the major action tag, and publish the Docker image and `comparadise-utils` package.
