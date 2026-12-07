# DEMONSTRATION MATERIAL - not official VJCET or university content.
import re
src = "int x = 10 + y;"
tokens = re.findall(r"[A-Za-z_]\w*|\d+|[=+;]", src)
print(len(tokens), tokens)
