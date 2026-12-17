# app1

A small Node.js service that stores and lists files in a Google Cloud Storage bucket.

This repository holds the application code. Its infrastructure (Terraform, Helm chart and app manifests) lives in [entur/app1-internal](https://github.com/entur/app1-internal), which also describes how to deploy it and how to test the endpoints.

## Using this as a template

Copy this repository together with `app1-internal`, and name both after your app, for example `app2` and `app2-internal`. Then follow the steps in the internal repository's README.

`setup.sh` in the internal repository only changes that repository. In your copy of this one, replace `app1` with your app ID in:

- `package.json` (`name`)
- `package-lock.json` (`name`, in two places), or run `npm install` after changing `package.json`

Also replace `@entur/team-plattform` in `CODEOWNERS` with your own team's GitHub handle, e.g. `@entur/team-x`.

## Running locally

Requires Node.js 24 and Application Default Credentials with access to a bucket (`gcloud auth application-default login`).

```sh
npm ci
BUCKET_NAME=<your-bucket> npm start
```

The service listens on port 8080 (override with `PORT`).

| Request | Description |
|---|---|
| `GET /health` | Health check, returns `{"status":"UP"}` |
| `GET /` | Lists the file names in the bucket |
| `PUT /<name>` | Uploads the request body as `<name>` |
| `GET /<name>` | Downloads `<name>` |

## Development

```sh
npm run typecheck
npm test
```

## Licence

EUPL v1.2, see [LICENCE.md](LICENCE.md).
