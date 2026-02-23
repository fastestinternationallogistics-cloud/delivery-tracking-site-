# Running Your Delivery Tracking Website

## How to Access on Your Phone

### Step 1: Find Your Computer's IP Address
1. Press Windows Key + R
2. Type "cmd" and press Enter
3. Type `ipconfig` and press Enter
4. Look for "IPv4 Address" - it will look like `192.168.x.x` or `10.x.x.x`

### Step 2: Start the Server
Double-click the `start_server.bat` file in this folder, or run:
```
python server.py
```

### Step 3: Note the Port Number
Look at the command prompt window after starting the server. It will show something like:
```
Starting server at http://localhost:XXXXX
Server running at http://localhost:XXXXX/
```
The number after the colon (XXXXX) is the port number you need to use.

### Step 4: Access from Your Phone
1. Make sure your phone is connected to the same WiFi network as your computer
2. Open your phone's web browser
3. Go to: `http://[YOUR_COMPUTER_IP]:[PORT_NUMBER]`

Replace `[YOUR_COMPUTER_IP]` with the IP address from Step 1.
Replace `[PORT_NUMBER]` with the port number from Step 3.
Example: `http://192.168.1.100:49733`

### Important Notes
- Both your computer and phone must be on the same WiFi network
- Windows Firewall may need to allow Python to accept connections
- If you get an error, temporarily disable firewall for testing
- Close the server by closing the command prompt window when done

## Alternative: Deploy Online
For permanent access from anywhere:

1. **GitHub Pages** (free):
   - Create a GitHub account
   - Upload all files from this folder to a new GitHub repository
   - Enable GitHub Pages in repository settings

2. **Netlify** (free):
   - Go to netlify.com/drop
   - Drag and drop this entire folder
   - Get instant deployment with custom URL

Your professional delivery tracking website will be accessible from any device with these methods!