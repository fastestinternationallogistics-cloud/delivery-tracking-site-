# Accessing Your Site Locally on Your Phone

## Step 1: Find Your Computer's IP Address

Open Command Prompt and run:
```
ipconfig
```

Look for "IPv4 Address" under your active network adapter (usually Ethernet or Wi-Fi).
It will look something like: `192.168.1.123` or `10.0.0.15`

## Step 2: Start the Local Server

Run the start_server.bat file:
```
double-click start_server.bat
```

Or manually run:
```
python server.py
```

## Step 3: Connect Your Phone to the Same WiFi

Make sure your phone is connected to the same WiFi network as your computer.

## Step 4: Access the Site on Your Phone

Open your phone's browser and go to:
```
http://[YOUR_COMPUTER_IP]:8000
```

Replace [YOUR_COMPUTER_IP] with the IP address you found in Step 1.
For example: `http://192.168.1.123:8000`

## Troubleshooting

- Make sure Windows Firewall isn't blocking Python
- Ensure both devices are on the same network
- If it doesn't work, temporarily disable firewall for testing
- If Python isn't recognized, install Python from python.org

## To Stop the Server

Close the Command Prompt window or press Ctrl+C in the terminal.