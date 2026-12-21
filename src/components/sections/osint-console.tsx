"use client";

import * as React from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Search,
  Loader2,
  Terminal,
  Network,
  FileText,
  MapPin,
  Mail,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type TargetType =
  | "domain"
  | "subdomain"
  | "ipv4"
  | "ipv6"
  | "cidr"
  | "asn"
  | "mac"
  | "hash"
  | "email"
  | "unknown";

interface Target {
  type: TargetType;
  value: string;
  domain?: string;
}

type RowStatus = "ok" | "warn" | "bad" | "info" | "none";

interface Row {
  k: string;
  v: string;
  status?: RowStatus;
  html?: boolean;
}

interface ModuleResult {
  rows: Row[];
  status: string;
  statusClass: RowStatus;
}

interface ModuleState {
  id: string;
  title: string;
  status: string;
  statusClass: RowStatus | "";
  rows: Row[];
  loading: boolean;
}

// ===== Fetch helpers =====
// Every source below is keyless and CORS-open (DNS-over-HTTPS, the RDAP
// registries, ipwho.is), so the console calls them directly.
//
// Sources that cannot be reached from a browser were removed rather than left
// to fail silently: the two public CORS proxies we relied on went away
// (allorigins 522, corsproxy.io now key-gated), taking crt.sh certificates,
// subdomains, security headers and tech stack with them; and archive.org now
// rate-limits its availability endpoint (429) while its CDX endpoint sends no
// access-control-allow-origin at all.

const fetchCache = new Map<string, unknown>();

// Response shapes of the public APIs used below. Only the fields this console
// reads are declared; everything else in the JSON is ignored.

/** DNS-over-HTTPS JSON answer (dns.google and cloudflare-dns.com). */
interface DohResponse {
  AD?: boolean;
  Answer?: { data: string }[];
}

/** One jCard property, for example ["fn", {}, "text", "Example Registrar"]. */
type VcardProperty = [string, unknown, string, unknown];

interface RdapEntity {
  roles?: string[];
  vcardArray?: [string, VcardProperty[]];
}

/** RDAP domain object (RFC 9083). */
interface RdapDomain {
  ldhName: string;
  entities?: RdapEntity[];
  events?: { eventAction: string; eventDate: string }[];
  status?: string[];
  nameservers?: { ldhName: string }[];
}

/** ipwho.is response, also used as the normalised shape for the ipapi.co fallback. */
interface GeoData {
  success?: boolean;
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  country_code?: string;
  latitude?: number;
  longitude?: number;
  connection?: { org?: string; isp?: string; asn?: string | number };
  timezone?: { id: string };
  type: string;
}

/** ipapi.co response (fallback GeoIP source). */
interface IpapiResponse {
  ip: string;
  city?: string;
  region?: string;
  country_name?: string;
  country_code?: string;
  latitude?: number;
  longitude?: number;
  org?: string;
  asn?: string;
  timezone: string;
  version: string;
}

async function cachedFetch(
  url: string,
  timeout: number,
  type: "json" | "text",
  headers?: Record<string, string>
): Promise<unknown> {
  const key = `${type}::${url}`;
  if (fetchCache.has(key)) return fetchCache.get(key);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal, headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = type === "json" ? await res.json() : await res.text();
    fetchCache.set(key, data);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson<T>(
  url: string,
  timeout = 9000,
  headers?: Record<string, string>
): Promise<T | null> {
  try {
    return (await cachedFetch(url, timeout, "json", headers)) as T;
  } catch {
    try {
      return (await cachedFetch(url, timeout, "json", headers)) as T;
    } catch {
      return null;
    }
  }
}

async function resolveDns(name: string, type: string): Promise<DohResponse | null> {
  const viaGoogle = await fetchJson<DohResponse>(`https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${type}`, 7000);
  // Cloudflare's DoH endpoint returns 400 without this Accept header.
  return (
    viaGoogle ??
    (await fetchJson<DohResponse>(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`,
      7000,
      { Accept: "application/dns-json" }
    ))
  );
}

function countryFlag(code?: string): string {
  if (!code || code.length !== 2) return "";
  return code.toUpperCase().replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

function classifyHostname(hostname: string): "domain" | "subdomain" {
  const h = hostname.replace(/^www\./, "");
  const parts = h.split(".");
  const isCcSld = /\.(co|com|org|net|gov|ac|edu)\.[a-z]{2}$/i.test(h);
  return parts.length > (isCcSld ? 3 : 2) ? "subdomain" : "domain";
}

function apexDomain(hostname: string): string {
  const h = hostname.replace(/^www\./, "");
  const parts = h.split(".");
  const isCcSld = /\.(co|com|org|net|gov|ac|edu)\.[a-z]{2}$/i.test(h);
  return parts.slice(isCcSld ? -3 : -2).join(".");
}

function matchProvider(haystack: string, table: [string, string][]): string | null {
  const h = (haystack || "").toLowerCase();
  for (const [needle, label] of table) if (h.includes(needle)) return label;
  return null;
}

const CLOUD_PROVIDERS: [string, string][] = [
  ["amazon", "AWS"], ["aws", "AWS"], ["google", "Google Cloud"], ["microsoft", "Microsoft Azure"],
  ["azure", "Microsoft Azure"], ["cloudflare", "Cloudflare"], ["digitalocean", "DigitalOcean"],
  ["ovh", "OVH"], ["hetzner", "Hetzner"], ["linode", "Akamai/Linode"], ["akamai", "Akamai"],
  ["oracle", "Oracle Cloud"], ["alibaba", "Alibaba Cloud"], ["leaseweb", "Leaseweb"],
  ["fastly", "Fastly"], ["vultr", "Vultr"], ["godaddy", "GoDaddy"], ["namecheap", "Namecheap"],
];

const DNS_PROVIDERS: [string, string][] = [
  ["cloudflare", "Cloudflare"], ["awsdns", "AWS Route 53"], ["googledomains", "Google"],
  ["google", "Google"], ["azure-dns", "Azure DNS"], ["domaincontrol", "GoDaddy"],
  ["dnsmadeeasy", "DNS Made Easy"], ["nsone", "NS1"], ["akam", "Akamai"],
  ["digitalocean", "DigitalOcean"], ["registrar-servers", "Namecheap"],
  ["name-services", "eNom"], ["dnsimple", "DNSimple"],
];

const DKIM_SELECTORS = ["default", "google", "selector1", "selector2", "k1", "dkim", "mail", "s1", "zoho", "protonmail", "fm1"];

// Shared scratch space that modules progressively fill in for the summary panel.
interface ScanContext {
  ips?: string[];
  ip?: string;
  asn?: string;
  org?: string;
  country?: string;
  countryCode?: string;
}

// ===== Module implementations - each hits a real, free, keyless public API =====

async function moduleDns(name: string, ctx: ScanContext): Promise<ModuleResult> {
  const types = ["A", "AAAA", "MX", "NS", "TXT", "CNAME", "SOA", "CAA"];
  const answers = await Promise.all(types.map((t) => resolveDns(name, t)));
  const rows: Row[] = [];
  let dnssec = false;
  const byType: Record<string, string[]> = {};
  answers.forEach((res, i) => {
    if (res?.AD) dnssec = true;
    const items = (res?.Answer || []) as { data: string }[];
    byType[types[i]] = items.map((a) => a.data);
    if (items.length) {
      items.forEach((a, j) => rows.push({ k: j === 0 ? types[i] : "", v: a.data, status: "info" }));
    } else {
      rows.push({ k: types[i], v: "", status: "none" });
    }
  });
  const wildcardProbe = await resolveDns(`zz${Math.random().toString(36).slice(2, 8)}.${name}`, "A");
  const wildcard = !!wildcardProbe?.Answer?.length;
  const dnsProvider = matchProvider((byType.NS || []).join(" "), DNS_PROVIDERS);

  rows.push({ k: "DNSSEC", v: dnssec ? "Signed & validated" : "Not enabled", status: dnssec ? "ok" : "warn" });
  rows.push({ k: "Wildcard", v: wildcard ? `Detected (*.${name})` : "Not detected", status: wildcard ? "warn" : "ok" });
  rows.push({ k: "DNS provider", v: dnsProvider || "Unknown", status: "info" });

  Object.assign(ctx, { ips: byType.A || [] });

  return {
    rows,
    status: byType.A?.length ? "resolves" : "no A",
    statusClass: byType.A?.length ? "ok" : "warn",
  };
}

/**
 * RDAP endpoints, taken from IANA's bootstrap registry (data.iana.org/rdap/dns.json).
 *
 * We query the registry directly instead of going through rdap.org. rdap.org is
 * a bootstrap redirector, and a CSP connect-src is enforced on every redirect
 * hop - so its 302 to the registry was being blocked, and every lookup failed
 * with "Failed to fetch" no matter which domain was entered.
 *
 * Every host listed here must also appear in the connect-src list in
 * src/app/layout.tsx, or the request is blocked before it leaves the page.
 */
const RDAP_ENDPOINTS: Record<string, string> = {
  com: "https://rdap.verisign.com/com/v1/",
  net: "https://rdap.verisign.com/net/v1/",
  org: "https://rdap.publicinterestregistry.org/rdap/",
  in: "https://rdap.nixiregistry.in/rdap/",
  ai: "https://rdap.identitydigital.services/rdap/",
  info: "https://rdap.identitydigital.services/rdap/",
  dev: "https://pubapi.registry.google/rdap/",
  app: "https://pubapi.registry.google/rdap/",
  uk: "https://rdap.nominet.uk/uk/",
  fr: "https://rdap.nic.fr/",
  biz: "https://rdap.nic.biz/",
  tv: "https://rdap.nic.tv/",
  xyz: "https://rdap.centralnic.com/xyz/",
  tech: "https://rdap.radix.host/rdap/",
  online: "https://rdap.radix.host/rdap/",
  site: "https://rdap.radix.host/rdap/",
  cloud: "https://rdap.registry.cloud/rdap/",
  au: "https://rdap.cctld.au/rdap/",
  ca: "https://rdap.ca.fury.ca/rdap/",
};

async function moduleWhois(domain: string): Promise<ModuleResult> {
  const tld = domain.split(".").pop()!.toLowerCase();
  const base = RDAP_ENDPOINTS[tld];

  // Distinguish "we have no way to ask" from "the registry says no such domain".
  if (!base) {
    return {
      rows: [{ k: "RDAP", v: `No RDAP endpoint configured for .${tld} - this is not a result for the target.`, status: "warn" }],
      status: "unsupported TLD",
      statusClass: "warn",
    };
  }

  const data = await fetchJson<RdapDomain>(`${base}domain/${encodeURIComponent(domain)}`);
  if (!data) {
    return {
      rows: [{ k: "RDAP", v: "Source unavailable - the registry could not be reached. This is not a result for the target.", status: "warn" }],
      status: "unavailable",
      statusClass: "warn",
    };
  }

  const registrarEntity = (data.entities || []).find((e) => (e.roles || []).includes("registrar"));
  const eventDate = (action: string) => {
    const ev = data.events?.find((e) => e.eventAction === action);
    return ev ? ev.eventDate.slice(0, 10) : "";
  };
  const expires = eventDate("expiration");
  let expiryStatus: RowStatus = "info";
  if (expires) {
    const daysLeft = (new Date(expires).getTime() - Date.now()) / 86400000;
    expiryStatus = daysLeft < 30 ? "bad" : daysLeft < 90 ? "warn" : "ok";
  }
  const registrarFn = registrarEntity
    ? (registrarEntity.vcardArray?.[1] || []).find((f) => f[0] === "fn")?.[3]
    : undefined;
  const registrarName = typeof registrarFn === "string" ? registrarFn : null;

  return {
    rows: [
      { k: "Domain", v: data.ldhName, status: "info" },
      { k: "Registrar", v: registrarName || "-" },
      { k: "Registered", v: eventDate("registration") },
      { k: "Updated", v: eventDate("last changed") },
      { k: "Expires", v: expires, status: expiryStatus },
      { k: "Status", v: (data.status || []).join(", ") },
      { k: "Nameservers", v: (data.nameservers || []).map((n) => n.ldhName).join("\n") },
    ],
    status: registrarName ? "ok" : "partial",
    statusClass: registrarName ? "ok" : "warn",
  };
}

async function moduleGeo(ip: string, ctx: ScanContext): Promise<ModuleResult> {
  let data = await fetchJson<GeoData>(`https://ipwho.is/${ip}`);
  if (!data?.success) {
    const alt = await fetchJson<IpapiResponse>(`https://ipapi.co/${ip}/json/`);
    if (alt) {
      data = {
        success: true,
        ip: alt.ip,
        city: alt.city,
        region: alt.region,
        country: alt.country_name,
        country_code: alt.country_code,
        latitude: alt.latitude,
        longitude: alt.longitude,
        connection: { org: alt.org, isp: alt.org, asn: (alt.asn || "").replace("AS", "") },
        timezone: { id: alt.timezone },
        type: alt.version,
      };
    }
  }
  if (!data?.success) return { rows: [{ k: "GeoIP", v: "Unavailable", status: "warn" }], status: "n/a", statusClass: "warn" };

  const cloud = matchProvider(data.connection?.org || data.connection?.isp || "", CLOUD_PROVIDERS);
  let ptr = "";
  if (ip.includes(".")) {
    const reverse = await resolveDns(`${ip.split(".").reverse().join(".")}.in-addr.arpa`, "PTR");
    ptr = reverse?.Answer?.[0]?.data || "";
  }

  Object.assign(ctx, {
    ip: data.ip,
    asn: data.connection?.asn ? "AS" + data.connection.asn : ctx.asn,
    org: data.connection?.org || data.connection?.isp,
    country: data.country,
    countryCode: data.country_code,
  });

  return {
    rows: [
      { k: "IP", v: data.ip, status: "info" },
      { k: "Type", v: data.type },
      { k: "Country", v: `${countryFlag(data.country_code)} ${data.country || ""}`.trim() },
      { k: "City / Region", v: [data.city, data.region].filter(Boolean).join(", ") },
      { k: "Timezone", v: data.timezone?.id ?? "" },
      { k: "Org / ISP", v: data.connection?.org || data.connection?.isp || "" },
      { k: "ASN", v: data.connection?.asn ? "AS" + data.connection.asn : "" },
      { k: "Cloud/Hosting", v: cloud || "Unknown", status: cloud ? "info" : "none" },
      { k: "Reverse DNS", v: ptr, status: ptr ? "ok" : "none" },
    ],
    status: "ok",
    statusClass: "ok",
  };
}

async function moduleEmailAuth(domain: string): Promise<ModuleResult> {
  const [txt, dmarcTxt, mx] = await Promise.all([
    resolveDns(domain, "TXT"),
    resolveDns("_dmarc." + domain, "TXT"),
    resolveDns(domain, "MX"),
  ]);
  const spf = (txt?.Answer || []).map((a) => a.data.replace(/"/g, "")).find((v: string) => v.includes("v=spf1"));
  const dmarc = (dmarcTxt?.Answer || []).map((a) => a.data.replace(/"/g, "")).find((v: string) => v.includes("v=DMARC1"));
  const mxRecords: string[] = (mx?.Answer || []).map((a) => a.data);
  const policy = dmarc ? /p=(\w+)/.exec(dmarc)?.[1] : undefined;

  const dkimSelectors: string[] = [];
  await Promise.all(
    DKIM_SELECTORS.map(async (sel) => {
      const res = await resolveDns(`${sel}._domainkey.${domain}`, "TXT");
      if (res?.Answer?.some((a) => /v=DKIM1|k=rsa|p=/.test(a.data))) dkimSelectors.push(sel);
    })
  );

  return {
    rows: [
      { k: "SPF", v: spf || "Not set", status: spf ? "ok" : "bad" },
      { k: "DKIM", v: dkimSelectors.length ? "Found: " + dkimSelectors.join(", ") : "No common selector", status: dkimSelectors.length ? "ok" : "warn" },
      { k: "DMARC", v: dmarc || "Not set - domain can be spoofed", status: policy === "reject" ? "ok" : dmarc ? "warn" : "bad" },
      { k: "Policy", v: policy ? "p=" + policy : "", status: policy === "reject" ? "ok" : policy ? "warn" : "none" },
      { k: "MX", v: mxRecords.join("\n"), status: mxRecords.length ? "info" : "warn" },
    ],
    status: policy ? "DMARC " + policy : spf ? "SPF only" : "open",
    statusClass: policy === "reject" ? "ok" : spf ? "warn" : "bad",
  };
}

function modulePivots(target: Target): ModuleResult {
  const v = target.value;
  const links: [string, string][] =
    target.type === "ipv4" || target.type === "ipv6"
      ? [
          ["Shodan", `https://www.shodan.io/host/${encodeURIComponent(v)}`],
          ["Censys", `https://search.censys.io/hosts/${encodeURIComponent(v)}`],
          ["VirusTotal", `https://www.virustotal.com/gui/ip-address/${encodeURIComponent(v)}`],
          ["AbuseIPDB", `https://www.abuseipdb.com/check/${encodeURIComponent(v)}`],
          ["BGP.HE", `https://bgp.he.net/ip/${encodeURIComponent(v)}`],
        ]
      : [
          ["Shodan", `https://www.shodan.io/search?query=hostname:${encodeURIComponent(v)}`],
          ["VirusTotal", `https://www.virustotal.com/gui/domain/${encodeURIComponent(v)}`],
          ["URLScan", `https://urlscan.io/domain/${encodeURIComponent(v)}`],
          ["SecurityTrails", `https://securitytrails.com/domain/${encodeURIComponent(v)}/dns`],
          ["crt.sh", `https://crt.sh/?q=${encodeURIComponent(v)}`],
          ["Wayback", `https://web.archive.org/web/*/${encodeURIComponent(v)}/*`],
        ];
  return { rows: links.map(([label, url]) => ({ k: label, v: url, status: "info", html: true })), status: `${links.length} links`, statusClass: "ok" };
}

// ===== Target classification =====

function classifyTarget(raw: string): Target | null {
  const trimmed = (raw || "").trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();

  if (/^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}\/\d{1,2}$/.test(trimmed)) return { type: "cidr", value: trimmed };
  if (/^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/.test(trimmed)) return { type: "ipv4", value: trimmed };
  if (/^as\d{1,10}$/i.test(trimmed)) return { type: "asn", value: trimmed.toUpperCase() };
  if (/^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(trimmed)) return { type: "mac", value: trimmed.toUpperCase() };
  if (/^[a-f0-9]{64}$/i.test(trimmed)) return { type: "hash", value: lower };
  if (/^[a-f0-9]{40}$/i.test(trimmed)) return { type: "hash", value: lower };
  if (/^[a-f0-9]{32}$/i.test(trimmed)) return { type: "hash", value: lower };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return { type: "email", value: lower, domain: lower.split("@")[1] };
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      return { type: classifyHostname(url.hostname), value: url.hostname };
    } catch {
      /* not a valid URL, fall through */
    }
  }
  if (/^([0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}$/i.test(trimmed) && trimmed.includes(":")) return { type: "ipv6", value: lower };
  const bareHost = lower.replace(/^www\./, "").replace(/\/.*$/, "").replace(/:.*/, "");
  if (/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(bareHost)) return { type: classifyHostname(bareHost), value: bareHost };
  return { type: "unknown", value: trimmed };
}

const MODULE_META: Record<string, { title: string; icon: React.ComponentType<{ className?: string }> }> = {
  dns: { title: "DNS Records", icon: Network },
  whois: { title: "WHOIS / RDAP", icon: FileText },
  geo: { title: "GeoIP & Hosting", icon: MapPin },
  email: { title: "Email Authentication", icon: Mail },
  pivots: { title: "Pivots & Links", icon: ExternalLink },
};

const STATUS_TEXT: Record<string, string> = {
  ok: "text-emerald-400",
  warn: "text-amber-400",
  bad: "text-red-400",
  info: "text-muted-foreground",
  none: "text-muted-foreground/60",
};
const STATUS_DOT: Record<string, string> = {
  ok: "bg-emerald-400",
  warn: "bg-amber-400",
  bad: "bg-red-400",
  info: "bg-muted-foreground",
  none: "bg-muted-foreground/30",
};

function ModuleRow({ row }: { row: Row }) {
  if (row.html && row.v.startsWith("http")) {
    return (
      <a
        href={row.v}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
      >
        open <ExternalLink className="h-3 w-3" />
      </a>
    );
  }
  return <span className={cn("text-xs", !row.v && "text-muted-foreground/40")}>{row.v || "-"}</span>;
}

function ModuleCard({ mod }: { mod: ModuleState }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const meta = MODULE_META[mod.id];
  const Icon = meta?.icon ?? FileText;

  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-card/40">
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-accent/10"
      >
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          <span className="text-sm font-semibold">{mod.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {mod.loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
          ) : (
            <span className={cn("font-mono text-xs", STATUS_TEXT[mod.statusClass] || "text-muted-foreground")}>{mod.status}</span>
          )}
          <span className="text-xs text-muted-foreground">{collapsed ? "▸" : "▾"}</span>
        </div>
      </button>
      {!collapsed && (
        <div className="border-t border-border/40 p-3">
          {mod.loading ? (
            <div className="space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded bg-muted/40" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-muted/40" />
              <div className="h-3 w-3/5 animate-pulse rounded bg-muted/40" />
            </div>
          ) : (
            <div className="space-y-1">
              {mod.rows.map((row, i) => (
                <div key={i} className="flex items-start gap-2 border-b border-border/20 py-1 last:border-0">
                  {row.status && <span className={cn("mt-1 h-1.5 w-1.5 shrink-0 rounded-full", STATUS_DOT[row.status])} />}
                  <span className="w-32 shrink-0 font-mono text-xs text-muted-foreground">{row.k}</span>
                  <div className="min-w-0 flex-1">
                    <ModuleRow row={row} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function OsintConsole() {
  const [target, setTarget] = React.useState("");
  const [scanning, setScanning] = React.useState(false);
  const [modules, setModules] = React.useState<ModuleState[]>([]);
  const [current, setCurrent] = React.useState<Target | null>(null);
  const [summary, setSummary] = React.useState<ScanContext>({});
  const resultsRef = React.useRef<HTMLDivElement>(null);

  const runScan = React.useCallback(
    async (raw?: string) => {
      const input = (raw ?? target).trim();
      if (!input) {
        toast.error("Enter a domain, IP, or target");
        return;
      }
      const parsed = classifyTarget(input);
      if (!parsed || parsed.type === "unknown") {
        toast.error("Couldn't classify that input");
        return;
      }

      setTarget(input);
      setCurrent(parsed);
      setScanning(true);
      const ctx: ScanContext & { cdn?: string; waf?: string; server?: string } = {};
      setSummary(ctx);

      const isDomainLike = parsed.type === "domain" || parsed.type === "subdomain" || parsed.type === "email";
      const isIp = parsed.type === "ipv4" || parsed.type === "ipv6";

      const ids = isDomainLike
        ? ["dns", "whois", "geo", "email", "pivots"]
        : isIp
        ? ["geo", "pivots"]
        : ["pivots"];

      setModules(ids.map((id) => ({ id, title: MODULE_META[id].title, status: "…", statusClass: "", rows: [], loading: true })));

      const setModule = (id: string, result: ModuleResult) =>
        setModules((prev) => prev.map((m) => (m.id === id ? { ...m, ...result, loading: false } : m)));

      const failWarn = (id: string, label: string): ModuleResult => ({
        rows: [{ k: label, v: "Failed", status: "warn" }],
        status: "error",
        statusClass: "warn",
      });

      if (isDomainLike) {
        const host = parsed.type === "email" ? parsed.domain! : parsed.value;
        const apex = apexDomain(host);
        const jobs: Promise<unknown>[] = [];

        // GeoIP needs the A record that moduleDns writes into ctx, so this
        // await is load-bearing: reading ctx.ips before DNS settled reported
        // "no A record" for domains that plainly have one.
        const dnsJob = moduleDns(host, ctx)
          .then((r) => setModule("dns", r))
          .catch(() => setModule("dns", failWarn("dns", "DNS")));
        jobs.push(dnsJob);

        jobs.push(
          moduleWhois(apex)
            .then((r) => setModule("whois", r))
            .catch(() => setModule("whois", failWarn("whois", "WHOIS")))
        );

        await dnsJob;
        const ip = ctx.ips?.[0];
        if (ip) {
          jobs.push(
            moduleGeo(ip, ctx)
              .then((r) => setModule("geo", r))
              .catch(() => setModule("geo", failWarn("geo", "GeoIP")))
          );
        } else {
          setModule("geo", { rows: [{ k: "geo", v: "Domain has no A record", status: "warn" }], status: "no IP", statusClass: "warn" });
        }

        jobs.push(moduleEmailAuth(apex).then((r) => setModule("email", r)).catch(() => setModule("email", failWarn("email", "Email"))));
        setModule("pivots", modulePivots(parsed));

        const summaryTimer = setInterval(() => setSummary({ ...ctx }), 900);
        await Promise.allSettled(jobs);
        clearInterval(summaryTimer);
        setSummary({ ...ctx });
      } else if (isIp) {
        const jobs = [
          moduleGeo(parsed.value, ctx).then((r) => setModule("geo", r)).catch(() => setModule("geo", failWarn("geo", "GeoIP"))),
        ];
        setModule("pivots", modulePivots(parsed));
        await Promise.allSettled(jobs);
        setSummary({ ...ctx });
      } else {
        setModule("pivots", modulePivots(parsed));
      }

      setScanning(false);
      toast.success(`Scan complete for ${parsed.value}`);
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    },
    [target]
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !scanning) runScan();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="domain · IP · ASN · email (e.g. google.com, 1.1.1.1)"
            className="pl-10 font-mono"
            aria-label="OSINT target"
          />
        </div>
        <Button onClick={() => runScan()} disabled={scanning} size="lg" className="">
          {scanning ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Terminal className="mr-2 h-4 w-4" />}
          {scanning ? "Scanning…" : "Scan"}
        </Button>
      </div>

      {!current && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Try:</span>
          {["google.com", "1.1.1.1", "github.com", "cloudflare.com"].map((ex) => (
            <button
              key={ex}
              onClick={() => {
                setTarget(ex);
                runScan(ex);
              }}
              className="rounded-[2px] border border-line-1 bg-bg-0 px-3 py-1 font-mono text-xs text-muted-foreground transition hover:border-primary/40 hover:text-primary"
            >
              {ex}
            </button>
          ))}
        </div>
      )}

      {current && (
        <div ref={resultsRef} className="space-y-4">
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg font-bold text-primary">{current.value}</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {current.type}
                  </Badge>
                  {scanning && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {summary.ip || ""}
                  {summary.asn ? ` · ${summary.asn}` : ""}
                  {summary.org ? ` · ${summary.org}` : ""}
                  {summary.country ? ` · ${countryFlag(summary.countryCode)} ${summary.country}` : ""}
                </div>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/contact">Request full assessment</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {modules.map((m) => (
              <ModuleCard key={m.id} mod={m} />
            ))}
          </div>

          <div className="rounded-lg border border-border/40 bg-background/40 p-3 text-center text-xs text-muted-foreground">
            Passive OSINT from public sources (DNS-over-HTTPS, RDAP registries, ipwho.is). Data is
            real but read-only - no active scanning or exploitation. For active validation,{" "}
            <Link href="/contact" className="text-primary hover:underline">
              request an assessment
            </Link>
            .
          </div>
        </div>
      )}
    </div>
  );
}
