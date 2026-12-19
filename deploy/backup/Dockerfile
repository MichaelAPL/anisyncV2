# Nightly encrypted Postgres dump to Cloudflare R2. Same major version as the database, so pg_dump matches.
# Built on the server (docs/deploy.md): docker build -t anisync-backup:2 deploy/backup
FROM postgres:17-bookworm

# rclone comes from its official release, not Debian: bookworm's rclone 1.60 checks each upload with
# `HEAD ...?versionId=`, which R2 answers with 501 Not Implemented, so every backup failed (first production run,
# 2026-12-18). Bump the version and its SHA-256 together (https://downloads.rclone.org/<version>/SHA256SUMS).
ARG RCLONE_VERSION=v1.76.1
ARG RCLONE_SHA256=76e009a1d5d9325eeec3f9e0f6140c48f7b06a8cc66cec4d8ce8f1024ffa6c31

RUN apt-get update \
 && apt-get install -y --no-install-recommends age curl ca-certificates unzip \
 && curl -fsSL --retry 5 -o /tmp/rclone.zip \
      "https://downloads.rclone.org/${RCLONE_VERSION}/rclone-${RCLONE_VERSION}-linux-amd64.zip" \
 && echo "${RCLONE_SHA256}  /tmp/rclone.zip" | sha256sum -c - \
 && unzip -j -q /tmp/rclone.zip "rclone-${RCLONE_VERSION}-linux-amd64/rclone" -d /usr/local/bin \
 && chmod 0755 /usr/local/bin/rclone \
 && rm /tmp/rclone.zip \
 && apt-get purge -y unzip && apt-get autoremove -y \
 && rm -rf /var/lib/apt/lists/*

COPY backup.sh schedule.sh /usr/local/bin/
RUN chmod 0755 /usr/local/bin/backup.sh /usr/local/bin/schedule.sh

USER postgres
ENTRYPOINT ["/usr/local/bin/schedule.sh"]
