# How to Run Your Delivery Tracking Website on Windows

## Prerequisites
- Make sure you have Python installed on your computer
- If you don't have Python, download it from https://python.org

## Method 1: Simple Double-Click Method (Easiest)

1. Navigate to your `fastest-international-logistics` folder
2. Double-click the `start_server.bat` file
3. A command prompt window will open showing the server address (usually port 8080 or another available port):
   ```
   Port 8080 is busy, using port [XXXXX] instead
   Starting server at http://localhost:[XXXXX]
   Server running at http://localhost:[XXXXX]/
   ```
4. Your website will automatically open in your default browser
5. If it doesn't open automatically, copy and paste the address shown in the command prompt
6. To stop the server, close the command prompt window

## Method 2: Using Command Prompt

1. Press `Windows Key + R`
2. Type `cmd` and press Enter
3. In the command prompt, type:
   ```
   cd "c:\Users\Godse\Downloads\InstagramAutomation-master\fastest-international-logistics"
   ```
4. Then type:
   ```
   python server.py
   ```
5. Open your web browser and go to `http://localhost:8080`
6. To stop the server, press `Ctrl + C` in the command prompt

## Method 3: Using PowerShell

1. Press `Windows Key`, type `PowerShell`, and press Enter
2. In PowerShell, type:
   ```
   cd "c:\Users\Godse\Downloads\InstagramAutomation-master\fastest-international-logistics"
   ```
3. Then type:
   ```
   python server.py
   ```
4. Open your web browser and go to `http://localhost:8080`
5. To stop the server, press `Ctrl + C` in PowerShell

## Troubleshooting

### If you get "python is not recognized" error:
- Install Python from https://python.org
- During installation, make sure to check "Add Python to PATH"

### If the server won't start:
- Make sure no other programs are using port 8080
- Close any other servers you might have running

### If you can't access the website:
- Make sure the server is running (the command prompt window is still open)
- Check that you typed the URL correctly: `http://localhost:8080`

## Opening in Browser Directly

When you run the server, it should automatically open in your browser. If it doesn't:

1. Check the command prompt window for the exact address (it may be `http://localhost:8080` or another port like `http://localhost:49733`)
2. Copy and paste that address into your browser
3. Or try `http://127.0.0.1:[PORT_NUMBER]` (replace PORT_NUMBER with the actual port shown in the command window)

## Testing the Tracking Feature

Once your website is running:
1. Enter a tracking code in the input field (try: FIL-2026-001, FIL-2026-002, or FIL-2026-003)
2. Click "Track" to see the package details
3. The site is fully responsive and works on both desktop and mobile

## Closing the Server

When you're done testing:
- Simply close the command prompt/PowerShell window
- Or press `Ctrl + C` in the terminal where the server is running

That's it! Your professional delivery tracking website is now running on your computer.