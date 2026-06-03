import os

file_path = r'C:\Users\Owner\OneDrive\GitHub\coaching-website\src\data\articles.js'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

new_prefix = """
      <div class="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8 italic text-blue-900">
        This article teaches a structured process for turning vague fear into specific, workable steps so your nervous system stops amplifying imagined danger.
      </div>
"""

# Find the start of the why-chain content
search_str = 'id: "why-chain",'
content_marker = 'content: `'

start_idx = content.find(search_str)
if start_idx != -1:
    marker_idx = content.find(content_marker, start_idx)
    if marker_idx != -1:
        insert_pos = marker_idx + len(content_marker)
        
        # Check if it's already there (to avoid duplicates)
        if "This article teaches a structured process" not in content[insert_pos:insert_pos+500]:
            updated_content = content[:insert_pos] + new_prefix + content[insert_pos:]
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(updated_content)
            print("Successfully added the summary sentence to the top of the anxiety article.")
        else:
            print("Sentence already exists.")
    else:
        print("Could not find content marker.")
else:
    print("Could not find why-chain article.")
