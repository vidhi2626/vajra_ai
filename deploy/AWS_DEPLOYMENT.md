# VAJRA AI — AWS Production Deployment Guide (Contact Us Backend & Nginx)

This document covers deploying and running the Node.js Contact Us backend (`server/index.js`) alongside the existing Nginx static marketing/app frontends and FastAPI tenant backend (`127.0.0.1:8000`).

**Confirmed AWS directory layout:**
- Git repository: `/home/ubuntu/apps/vajra_ai`
- Static deployment directories:
  - `/var/www/vajra/home`
  - `/var/www/vajra/main`
  - `/var/www/vajra/card`

> **Note:** The existing `deploy-vajra website` script deploys the static website build only. It does **not** install Node dependencies, configure `/etc/vajra-ai/contact.env`, or create/start/restart the `vajra-contact` systemd service. The manual steps below are required on the AWS server.

---

## 1. Install Dependencies on AWS

The repository uses `pnpm` (`pnpm-lock.yaml`, `lockfileVersion: '9.0'`; no `package-lock.json`). On the AWS instance, in `/home/ubuntu/apps/vajra_ai`, install production dependencies using the same `pnpm` version as `deploy-vajra website`:

```bash
cd /home/ubuntu/apps/vajra_ai
npx --yes pnpm@10.34.10 install --prod --frozen-lockfile
```

*(For building `dist/` or running the full Vitest suite, Node.js `>= 22.22.2` or `^24.15.0` is recommended.)*

---

## 2. Configure the Production Environment File (Outside Git)

Create `/etc/vajra-ai/contact.env` with restricted permissions so credentials are never stored inside `/home/ubuntu/apps/vajra_ai` or tracked by Git:

```bash
sudo mkdir -p /etc/vajra-ai
sudo tee /etc/vajra-ai/contact.env > /dev/null <<'EOF'
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=vajra.techworks@gmail.com
SMTP_PASS=<YOUR_16_CHARACTER_GMAIL_APP_PASSWORD>
CONTACT_RECIPIENT_EMAIL=vajra.techworks@gmail.com
EOF

sudo chown root:ubuntu /etc/vajra-ai/contact.env
sudo chmod 640 /etc/vajra-ai/contact.env
```

*(Alternatively, set `RESEND_API_KEY` or `SENDGRID_API_KEY` instead of `SMTP_PASS`. In `NODE_ENV=production`, missing credentials return HTTP `500` rather than silently succeeding.)*

---

## 3. Create and Enable the Node.js systemd Service

Verify the Node.js binary path on the server (`which node`, expected `/usr/bin/node`; update `ExecStart` if different), then install and enable [deploy/vajra-contact.service](vajra-contact.service):

```bash
sudo cp /home/ubuntu/apps/vajra_ai/deploy/vajra-contact.service /etc/systemd/system/vajra-contact.service
sudo systemctl daemon-reload
sudo systemctl enable --now vajra-contact
sudo systemctl status vajra-contact --no-pager
```

Key service guarantees:
- Runs as `ubuntu:ubuntu` in `WorkingDirectory=/home/ubuntu/apps/vajra_ai`.
- Binds strictly to `127.0.0.1:3001` (`HOST=127.0.0.1`, `PORT=3001`, `NODE_ENV=production`) so port `3001` is not publicly exposed.
- Automatically starts on boot (`multi-user.target`) and restarts on failure (`Restart=always`, `RestartSec=5`).
- Logs to systemd journal (`sudo journalctl -u vajra-contact -f`).

---

## 4. Integrate Nginx Routing Without Breaking FastAPI

Your existing production Nginx configuration already contains:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:8000;
}
```

**Preserve that existing `location /api/` block and do NOT add a duplicate `location /api/` block.**

In your existing production Nginx `server { ... }` block, **ADD ONLY** the exact-match block from [deploy/nginx-vajra.conf](nginx-vajra.conf):

```nginx
location = /api/contact {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

**Why this works:** In Nginx, an exact-match modifier (`location = /api/contact`) takes highest precedence over prefix matches (`location /api/`). As a result, `/api/contact` is proxied to the Node.js contact backend on `127.0.0.1:3001`, while all other `/api/` requests continue going to FastAPI on `127.0.0.1:8000`, and existing static/tenant/Digital Business Card routes remain untouched.

Test and reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 5. Verify the Contact API After Deployment

1. **Check the local Node health endpoint:**
   ```bash
   curl -i http://127.0.0.1:3001/api/health
   # Expected: HTTP/1.1 200 OK -> {"status":"ok","service":"VAJRA AI Contact Service"}
   ```

2. **Check validation through Nginx (`POST /api/contact`):**
   ```bash
   curl -i -X POST https://<YOUR_DOMAIN>/api/contact \
     -H "Content-Type: application/json" \
     -d '{}'
   # Expected: HTTP/1.1 422 Unprocessable Entity -> {"success":false,"error":"Validation failed.",...}
   # (Confirms Nginx routed /api/contact to Node.js rather than returning 404.)
   ```

3. **Verify FastAPI `/api/` routing is intact:**
   ```bash
   curl -i https://<YOUR_DOMAIN>/api/health
   ```

4. **Monitor logs during a live form submission:**
   ```bash
   sudo journalctl -u vajra-contact -n 50 --no-pager
   ```

---

## 6. Additional Manual Commands Beyond `deploy-vajra website`

Whenever backend code (`server/`) or dependencies (`package.json`) are updated in `/home/ubuntu/apps/vajra_ai`, run:

```bash
cd /home/ubuntu/apps/vajra_ai
npx --yes pnpm@10.34.10 install --prod --frozen-lockfile
sudo systemctl restart vajra-contact
sudo systemctl status vajra-contact --no-pager
```

And if Nginx configuration changes:

```bash
sudo nginx -t && sudo systemctl reload nginx
```
