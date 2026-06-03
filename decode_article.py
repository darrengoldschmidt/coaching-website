import os

file_path = r'C:\Users\Owner\OneDrive\GitHub\coaching-website\Articles\Anxiety article.txt'
output_path = r'C:\Users\Owner\OneDrive\GitHub\coaching-website\anxiety_raw.txt'

with open(file_path, 'rb') as f:
    data = f.read()

# Try to decode or just save as raw to see what's in it
with open(output_path, 'w', encoding='utf-8', errors='ignore') as f:
    f.write(data.decode('utf-8', errors='ignore'))
