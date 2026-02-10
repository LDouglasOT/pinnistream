import os
import shutil
import subprocess
import sys

def main():
    # 1. Force kill any existing node/next processes
    print("Stopping existing processes...")
    subprocess.run("pkill -9 node", shell=True, capture_output=True)
    
    # 2. Path to the .next directory
    next_dir = os.path.join(os.getcwd(), ".next")
    
    # 3. Remove the .next folder to clear locks and cache
    if os.path.exists(next_dir):
        print(f"Clearing cache and locks at {next_dir}...")
        try:
            shutil.rmtree(next_dir)
        except Exception as e:
            print(f"Error clearing cache: {e}")

    # 4. Start the dev server
    print("Starting Next.js dev server...")
    try:
        # We use npx next dev directly to bypass potential package.json issues
        subprocess.run(["npx", "next", "dev"])
    except KeyboardInterrupt:
        print("\nServer stopped.")

if __name__ == "__main__":
    main()