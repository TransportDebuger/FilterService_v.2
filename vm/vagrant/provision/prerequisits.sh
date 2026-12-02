#!/bin/bash
set -e

# 1. Системные зависимости (ДОБАВЛЕНО: libsqlite3-dev для сборки C++)
sudo apt update
sudo apt install -y net-tools inotify-tools python3-venv python3-pip python3-dev build-essential libsqlite3-dev cmake

# 2. Создание базовых директорий и директории для SQLite
mkdir -p /var/xmlfilter/incoming
mkdir -p /opt/xmlfilter/backups
mkdir -p /opt/xmlfilter/.trash
mkdir -p /var/log/xmlfilter
mkdir -p /opt/xmlfilter/data

# Назначение прав (vagrant должен иметь доступ ко всем рабочим директориям)
sudo chown -R vagrant:vagrant /var/xmlfilter /opt/xmlfilter/backups /opt/xmlfilter/.trash /var/log/xmlfilter /opt/xmlfilter/data

# 3. Создание db_config.json (Единый источник истины для путей к БД)
cat <<'EOF' > /opt/xmlfilter/db_config.json
{
  "sqlite_db_path": "/opt/xmlfilter/data/app.db",
  "comparison_list_id": 1
}
EOF
chown vagrant:vagrant /opt/xmlfilter/db_config.json
chmod 644 /opt/xmlfilter/db_config.json

# 4. Скрипт синхронизации входящих файлов
sudo tee /usr/local/bin/xmlfilter-sync-incoming.sh >/dev/null <<'EOF_SYNC'
#!/usr/bin/env bash
set -e
SRC="/host/incoming"
DST="/var/xmlfilter/incoming"
mkdir -p "$SRC" "$DST"
while true; do
    rsync -a --remove-source-files "$SRC"/ "$DST"/ 2>/dev/null || true
    sleep 1
done
EOF_SYNC
chmod +x /usr/local/bin/xmlfilter-sync-incoming.sh

sudo tee /etc/systemd/system/xmlfilter-sync-incoming.service >/dev/null <<'EOF_SVC_SYNC'
[Unit]
Description=Sync incoming test files
[Service]
Type=simple
User=vagrant
ExecStart=/usr/local/bin/xmlfilter-sync-incoming.sh
Restart=always
[Install]
WantedBy=multi-user.target
EOF_SVC_SYNC

# 5. Настройка прав для PID-файла и sudoers
sudo tee /etc/tmpfiles.d/xmlfilter.conf >/dev/null <<'EOF'
f /run/xmlfilter.pid 0644 vagrant vagrant -
EOF
systemd-tmpfiles --create /etc/tmpfiles.d/xmlfilter.conf

sudo tee /etc/sudoers.d/xmlfilter_webapp >/dev/null <<'EOF_SUDO'
vagrant ALL=(ALL) NOPASSWD: /bin/systemctl reload xmlfilter, /bin/systemctl restart xmlfilter, /bin/systemctl is-active xmlfilter
EOF_SUDO
sudo chmod 0440 /etc/sudoers.d/xmlfilter_webapp

# 6. Инициализация Flask-приложения
WEB_APP_DIR="/opt/xmlfilter/web_app"

#if [ ! -d "$WEB_APP_DIR/venv" ]; then
    python3 -m venv "$WEB_APP_DIR/venv"
#fi
"$WEB_APP_DIR/venv/bin/pip" install --upgrade pip
"$WEB_APP_DIR/venv/bin/pip" install -r "$WEB_APP_DIR/requirements.txt"

# Генерация .env
cat <<'EOF_ENV' > "$WEB_APP_DIR/.env"
CONFIG_PATH=/opt/xmlfilter/config/config.json
BACKUP_DIR=/opt/xmlfilter/backups
CONFIG_SCHEMA_PATH=/opt/xmlfilter/config/schema.json

JWT_SECRET=vagrant_dev_insecure_secret
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRES_MINUTES=60
JWT_REFRESH_TOKEN_EXPIRES_DAYS=30

SERVICE_NAME=xmlfilter
SERVICE_PID_FILE=/var/run/xmlfilter.pid
SERVICE_METRICS_PORT=9090

DATABASE_PATH=/opt/xmlfilter/data/app.db
EXPORT_TOKEN_TTL_SECONDS=3600
TRASH_DIR=/opt/xmlfilter/.trash
PUSH_DISPATCH_INTERVAL_SECONDS=10
EOF_ENV

chown -R vagrant:vagrant "$WEB_APP_DIR"

# Создание начального пользователя (admin/admin)
cd "$WEB_APP_DIR"
./venv/bin/python scripts/create_admin.py || true

# 7. Systemd Unit-файлы

# ДОБАВЛЕНО: Unit для C++ сервиса (xmlfilter.service)
sudo tee /etc/systemd/system/xmlfilter.service >/dev/null <<'EOF_SVC_CPP'
[Unit]
Description=XMLFilter main service
After=network.target

[Service]
Type=simple
User=vagrant
WorkingDirectory=/opt/xmlfilter
Environment=SQLITE_DB_PATH=/opt/xmlfilter/data/app.db
ExecStart=/opt/xmlfilter/bin/xmlfilter --config /opt/xmlfilter/config/config.json --environment production
Restart=always
RestartSec=5
PIDFile=/var/run/xmlfilter.pid
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
EOF_SVC_CPP
chmod +x /opt/xmlfilter/bin/xmlfilter

sudo tee /etc/systemd/system/xmlfilter-config-app.service >/dev/null <<'EOF_SVC_FLASK'
[Unit]
Description=XMLFilter Flask Config Web App
After=network.target

[Service]
Type=simple
User=vagrant
WorkingDirectory=/opt/xmlfilter/web_app
ExecStart=/opt/xmlfilter/web_app/venv/bin/python web/app.py
Restart=always
RestartSec=3
Environment=PYTHONUNBUFFERED=1

[Install]
WantedBy=multi-user.target
EOF_SVC_FLASK

# 8. Активация сервисов
sudo systemctl daemon-reload
sudo systemctl enable --now xmlfilter-sync-incoming.service
sudo systemctl enable --now xmlfilter-config-app.service

# C++ сервис включаем, но не стартуем сразу, так как бинарь может быть еще не синхронизирован из host
sudo systemctl enable xmlfilter.service

echo "Provisioning completed successfully."