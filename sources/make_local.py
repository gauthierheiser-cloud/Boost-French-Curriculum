"""Crée une copie hors ligne : retire la police Google, pour ouvrir index.html sans Internet."""
import re, sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding="utf-8").read()
s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', "", s)
open(dst, "w", encoding="utf-8").write(s)
