# -*- coding: utf-8 -*-
"""GTM の「コンテナをインポート」で読み込ませる設定ファイルを作る。
出力: docs/measurement/gtm-container-maruji.json
"""
import json, os

GA4_ID = "G-JS5925492F"
CLARITY_ID = "vqbc1qlo48"
ALL_PAGES = "2147479553"  # GTM 組み込みの「All Pages」トリガー
EVENTS = ["tel_click", "contact_click", "line_click", "cta_click", "contact_form_submit", "generate_lead"]
PARAMS = ["cta_type", "cta_area", "cta_label", "link_url", "form_type", "plan"]

BASE = {"accountId": "6442506875", "containerId": "330697442"}


def tpl(key, value):
    return {"type": "TEMPLATE", "key": key, "value": value}


variables = []
for i, p in enumerate(PARAMS):
    variables.append({**BASE, "variableId": str(20 + i), "name": f"DLV - {p}", "type": "v",
                      "parameter": [
                          {"type": "INTEGER", "key": "dataLayerVersion", "value": "2"},
                          {"type": "BOOLEAN", "key": "setDefaultValue", "value": "false"},
                          tpl("name", p),
                      ]})

triggers = [{
    **BASE, "triggerId": "10", "name": "CE - 予約導線のボタン", "type": "CUSTOM_EVENT",
    "customEventFilter": [{"type": "MATCH_REGEX", "parameter": [
        tpl("arg0", "{{_event}}"),
        tpl("arg1", "^(" + "|".join(EVENTS) + ")$"),
    ]}],
}]

clarity_html = (
    '<script type="text/javascript">\n'
    '(function(c,l,a,r,i,t,y){\n'
    '  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};\n'
    '  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;\n'
    '  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);\n'
    f'}})(window, document, "clarity", "script", "{CLARITY_ID}");\n'
    '</script>'
)

tags = [
    {**BASE, "tagId": "1", "name": "GA4 - Googleタグ（全ページ）", "type": "googtag",
     "parameter": [tpl("tagId", GA4_ID)],
     "firingTriggerId": [ALL_PAGES], "tagFiringOption": "ONCE_PER_EVENT",
     "monitoringMetadata": {"type": "MAP"}, "consentSettings": {"consentStatus": "NOT_SET"}},
    {**BASE, "tagId": "2", "name": "GA4 - 予約導線のボタン計測", "type": "gaawe",
     "parameter": [
         {"type": "BOOLEAN", "key": "sendEcommerceData", "value": "false"},
         tpl("eventName", "{{Event}}"),
         tpl("measurementIdOverride", GA4_ID),
         {"type": "LIST", "key": "eventSettingsTable", "list": [
             {"type": "MAP", "map": [tpl("parameter", p), tpl("parameterValue", "{{DLV - " + p + "}}")]}
             for p in PARAMS
         ]},
     ],
     "firingTriggerId": ["10"], "tagFiringOption": "ONCE_PER_EVENT",
     "monitoringMetadata": {"type": "MAP"}, "consentSettings": {"consentStatus": "NOT_SET"}},
    {**BASE, "tagId": "3", "name": "Microsoft Clarity（全ページ）", "type": "html",
     "parameter": [tpl("html", clarity_html), {"type": "BOOLEAN", "key": "supportDocumentWrite", "value": "false"}],
     "firingTriggerId": [ALL_PAGES], "tagFiringOption": "ONCE_PER_EVENT",
     "monitoringMetadata": {"type": "MAP"}, "consentSettings": {"consentStatus": "NOT_SET"}},
]

builtins = [{**BASE, "type": t, "name": n} for t, n in [
    ("EVENT", "Event"), ("PAGE_URL", "Page URL"), ("PAGE_HOSTNAME", "Page Hostname"),
    ("PAGE_PATH", "Page Path"), ("REFERRER", "Referrer"),
]]

container = {
    "exportFormatVersion": 2,
    "exportTime": "2026-12-21 00:00:00",
    "containerVersion": {
        "path": "accounts/6442506875/containers/330697442/versions/0",
        **BASE,
        "containerVersionId": "0",
        "container": {"path": "accounts/6442506875/containers/330697442", **BASE, "name": "maruji.info",
                      "publicId": "GTM-W3ZZWT6Z", "usageContext": ["WEB"]},
        "tag": tags,
        "trigger": triggers,
        "variable": variables,
        "builtInVariable": builtins,
    },
}

here = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(here, "..", "docs", "measurement", "gtm-container-maruji.json")
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, "w", encoding="utf-8", newline="\n") as f:
    json.dump(container, f, ensure_ascii=False, indent=2)
print("出力:", os.path.normpath(out))
print("タグ", len(tags), "／トリガー", len(triggers), "／変数", len(variables), "／組み込み変数", len(builtins))
