import json,sys
try:
    d=json.load(sys.stdin)
except Exception as e:
    print("ERR",e); sys.exit()
for r in d:
    lic=(r.get("license") or {}).get("key","none")
    desc=(r.get("description") or "")[:110]
    print("%s | *%s | %s | pushed %s | %s" % (r["fullName"], r["stargazersCount"], lic, r["pushedAt"][:10], desc))
