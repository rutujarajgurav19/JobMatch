import json
import zipfile
import base64
from io import BytesIO

# Function to create a simple PNG image (blue square for icons)
def create_simple_png(color=(0, 0, 255), size=32):
    # Simple PNG creation - for demo, using a basic approach
    # In real implementation, use PIL or similar
    # For now, placeholder
    return b"placeholder_png_data"

# SB3 project structure
project_data = {
    "targets": [
        {
            "isStage": True,
            "name": "Stage",
            "variables": {},
            "lists": {},
            "broadcasts": {},
            "blocks": {},
            "comments": {},
            "currentCostume": 0,
            "costumes": [
                {
                    "name": "backdrop1",
                    "dataFormat": "svg",
                    "assetId": "cd21514d0531fdffb22204e0ec5ed84a",
                    "md5ext": "cd21514d0531fdffb22204e0ec5ed84a.svg",
                    "rotationCenterX": 240,
                    "rotationCenterY": 180
                }
            ],
            "sounds": [],
            "volume": 100,
            "layerOrder": 0,
            "tempo": 60,
            "videoTransparency": 50,
            "videoState": "on",
            "textToSpeechLanguage": None
        },
        {
            "isStage": False,
            "name": "Desktop Icon",
            "variables": {},
            "lists": {},
            "broadcasts": {},
            "blocks": {
                "block1": {
                    "opcode": "event_whenflagclicked",
                    "next": "block2",
                    "parent": None,
                    "inputs": {},
                    "fields": {},
                    "shadow": False,
                    "topLevel": True
                },
                "block2": {
                    "opcode": "looks_say",
                    "next": None,
                    "parent": "block1",
                    "inputs": {
                        "MESSAGE": [1, [10, "Welcome to Windows Desktop!"]]
                    },
                    "fields": {},
                    "shadow": False,
                    "topLevel": False
                }
            },
            "comments": {},
            "currentCostume": 0,
            "costumes": [
                {
                    "name": "icon",
                    "bitmapResolution": 1,
                    "dataFormat": "png",
                    "assetId": "icon_asset_id",
                    "md5ext": "icon_asset_id.png",
                    "rotationCenterX": 16,
                    "rotationCenterY": 16
                }
            ],
            "sounds": [],
            "volume": 100,
            "layerOrder": 1,
            "visible": True,
            "x": 0,
            "y": 0,
            "size": 100,
            "direction": 90,
            "draggable": False,
            "rotationStyle": "all around"
        }
    ],
    "monitors": [],
    "extensions": [],
    "meta": {
        "semver": "3.0.0",
        "vm": "0.2.0",
        "agent": "Python SB3 Generator"
    }
}

# Create the SB3 file
def generate_sb3(filename="windows_desktop.sb3"):
    with zipfile.ZipFile(filename, 'w') as zf:
        # Write project.json
        zf.writestr("project.json", json.dumps(project_data, indent=2))

        # Add assets (placeholders)
        # For demo, add a simple text file as asset
        zf.writestr("icon_asset_id.png", create_simple_png())

    print(f"SB3 file '{filename}' generated successfully!")

if __name__ == "__main__":
    generate_sb3()
