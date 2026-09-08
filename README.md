# 🔐 Cyber Nexas Backend

Python/Flask backend for **Cyber Nexas**, an AI-powered mobile cybersecurity platform.

The backend provides REST APIs and real-time services for machine-learning-based anomaly detection, password breach checking, Wi-Fi risk analysis, secure vault operations, intruder detection, and security event monitoring.

---

## 🚀 Features

### 🤖 AI Anomaly Detection

Runs a TensorFlow Lite autoencoder to identify anomalous device and network behavior.

The model works with normalized telemetry features and determines whether activity is normal or suspicious based on reconstruction error and a configured threshold.

### 🔐 Password Security

Integrates with the **Have I Been Pwned** password API using k-anonymity principles to check whether passwords have appeared in known breaches without sending the complete password to the service.

### 📡 Wi-Fi Scanner

Scans available wireless networks and provides information that can be used for network risk analysis.

### 🔑 Secure Vault

Provides backend services for storing and retrieving protected credential information.

### 📸 Intruder Detection

Captures and stores images following unauthorized access attempts.

### ⚡ Real-Time Events

Uses Flask-SocketIO to provide live security/anomaly events to connected clients.

---

## 🏗️ Architecture

```text
Flutter Mobile Application
            │
            │ HTTP / SocketIO
            ▼
      Flask REST API
            │
     ┌──────┼─────────┐
     ▼      ▼         ▼
    ML    Security   Database
  Engine   Services
     │
     ▼
TensorFlow Lite
Autoencoder
     │
     ▼
Anomaly Score
     │
     ▼
Normal / Suspicious
```

---

## 🧠 Machine Learning Components

```text
Telemetry Input
      ↓
Feature Extraction
      ↓
StandardScaler
      ↓
TFLite Autoencoder
      ↓
Reconstruction Error
      ↓
Threshold
      ↓
Anomaly Classification
```

### Model Files

| File                       | Purpose                                 |
| -------------------------- | --------------------------------------- |
| `autoencoder_quant.tflite` | Quantized TensorFlow Lite anomaly model |
| `scaler.pkl`               | Feature normalization scaler            |
| `threshold.txt`            | Anomaly detection threshold             |

---

## 📊 Telemetry Features

The anomaly detection pipeline can use features such as:

* `session_duration`
* `bytes_sent`
* `bytes_recv`
* `conn_count`
* `unique_dest_ips`
* `failed_logins`
* `new_installs`
* `permission_changes`
* `cpu_pct`
* `battery_drain`

---

## 🛠️ Technology Stack

* Python
* Flask
* Flask-SocketIO
* TensorFlow
* TensorFlow Lite
* Scikit-learn
* Joblib
* OpenCV
* Oracle Database
* Have I Been Pwned API

---

## 📡 API Modules

The backend exposes services for:

```text
Authentication
    ├── Register
    └── Login

Anomaly Detection
    └── /detect

Wi-Fi
    └── /wifi-scan

Password Vault
    ├── /vault/add
    ├── /vault
    ├── /vault/check-password
    └── /vault/check-all

Intruder Detection
    ├── /intruders
    └── /intruder-image/<filename>

Security Events
    ├── /events
    └── Socket.IO dashboard
```

---

## ⚙️ Installation

### Clone

```bash
git clone https://github.com/MrunalAiNexus/cyber-ai-server-.git
cd cyber-ai-server-
```

### Create virtual environment

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

macOS/Linux:

```bash
source venv/bin/activate
```

### Install dependencies

```bash
pip install -r requirements.txt
```

### Configure environment variables

Store database credentials, secret keys, and API configuration in environment variables.

**Never commit real credentials or private keys to GitHub.**

### Run

```bash
python app.py
```

The server runs on:

```text
http://localhost:5000
```

---

## 🔒 Security Note

This repository contains security-sensitive functionality.

Before deployment:

* Remove credentials from source control.
* Rotate any credentials that may have been exposed.
* Use environment variables for secrets.
* Enable HTTPS.
* Configure production authentication.
* Restrict database access.
* Validate all uploaded files.

---

## 👩‍💻 Author

**Mrunal**

GitHub: https://github.com/MrunalAiNexus
