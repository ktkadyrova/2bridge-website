import os
import re

def remove_comments_from_str(text, file_ext):
    if file_ext in ['.ts', '.tsx', '.js', '.jsx', '.css']:
        # 1. Remove JSX comments with braces: {/* comment */}
        text = re.sub(r'\{\s*/\*[\s\S]*?\*/\s*\}', '', text)
        
        # 2. Regex for JS/TS/CSS comments (standard // and /* */)
        # Matches strings first to avoid replacing // inside them
        pattern = r'("(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])*\'|`(?:\\.|[^`\\])*`)|(/\*[\s\S]*?\*/|//.*)'
        def replace(match):
            if match.group(2):
                return "" # It's a comment
            else:
                return match.group(1) # It's a string, keep it
        text = re.sub(pattern, replace, text)
        
        # 3. Clean up empty JSX braces if any left
        text = re.sub(r'\{\s*\}', '', text)
        
    elif file_ext == '.html':
        # Regex for HTML comments
        text = re.sub(r'<!--[\s\S]*?-->', '', text)
    
    # Condense multiple empty lines (max 2)
    text = re.sub(r'\n\s*\n\s*\n+', '\n\n', text)
    
    return text

def process_directory(directory):
    skip_dirs = {'.next', 'node_modules', '.git', '.agent', '.gemini'}
    target_exts = {'.ts', '.tsx', '.js', '.jsx', '.css', '.html'}
    
    for root, dirs, files in os.walk(directory):
        dirs[:] = [d for d in dirs if d not in skip_dirs]
        for file in files:
            ext = os.path.splitext(file)[1]
            if ext in target_exts:
                filepath = os.path.join(root, file)
                print(f"Processing: {filepath}")
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    new_content = remove_comments_from_str(content, ext)
                    
                    if new_content != content:
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"  Fixed: {filepath}")
                except Exception as e:
                    print(f"  Error processing {filepath}: {e}")

if __name__ == "__main__":
    process_directory('.')
