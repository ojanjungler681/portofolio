"""
Fix mojibake encoding: file was read as cp1252 then re-saved as UTF-8.
Reverse: decode UTF-8 → encode back to cp1252 bytes → decode as UTF-8.
"""
import os

def fix_mojibake(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        mojibake = f.read()

    # Re-encode char by char back to original bytes (cp1252 → original UTF-8 bytes)
    result_bytes = bytearray()
    for ch in mojibake:
        try:
            result_bytes.extend(ch.encode('cp1252'))
        except (UnicodeEncodeError, ValueError):
            try:
                result_bytes.extend(ch.encode('latin-1'))
            except Exception:
                result_bytes.extend(ch.encode('utf-8'))

    fixed = result_bytes.decode('utf-8', errors='replace')

    with open(filepath, 'w', encoding='utf-8', newline='\n') as f:
        f.write(fixed)

    print(f"Fixed: {filepath}")

base = os.path.dirname(os.path.abspath(__file__))
fix_mojibake(os.path.join(base, 'index.html'))
fix_mojibake(os.path.join(base, 'Portfolio.jsx'))
print("Done! Reload browser to see changes.")
