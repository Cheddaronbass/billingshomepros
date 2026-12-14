import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { baseUrl, publicPages } from "../../../lib/publicPages";
import { changes } from "../../../lib/indexChanges";

export const maxDuration = 120;
export const dynamic = "force-dynamic";
const key = "e25f93514359803e43d2a014afbc4df4";

async function fingerprint(url) {
  const res = await fetch(url, {cache:"no-store", redirect:"error", signal:AbortSignal.timeout(12000)});
  if (!res.ok) throw new Error("Page unavailable: " + url);
  const html = await res.text();
  const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!content) throw new Error("Empty page: " + url);
  return createHash("sha256").update(content).digest("hex");
}

export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret)
    return new Response("Unauthorized", {status:401});
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const table = db.from("bhp_indexnow_state");
  const {data, error} = await table.select("snapshot").eq("id",1).single();
  if (error) throw error;
  const before = data.snapshot;
  const pages = await publicPages();
  if (pages.length < Object.keys(before).length * 0.8) throw new Error("Unexpected sitemap shrinkage");
  const next = {};
  const staticPages = [];
  for (const page of pages) {
    next[page.url] = {date:page.lastModified || null};
    if (!page.url.startsWith(baseUrl + "/pros/")) staticPages.push(page.url);
  }
  let failed = 0;
  for (let i=0; i<staticPages.length; i+=6) {
    await Promise.all(staticPages.slice(i,i+6).map(async url => {
      try { next[url].hash = await fingerprint(url); }
      catch {
        failed++;
        console.error("IndexNow page check failed", url);
        if (before[url]) next[url] = before[url];
        else delete next[url];
      }
    }));
  }
  const urlList = changes(before,next);
  let status = null;
  if (urlList.length) {
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method:"POST", headers:{"Content-Type":"application/json; charset=utf-8"},
      body:JSON.stringify({host:new URL(baseUrl).host,key,keyLocation:baseUrl+"/"+key+".txt",urlList}),
      signal:AbortSignal.timeout(15000)
    });
    status = response.status;
    if (![200,202].includes(status)) throw new Error("IndexNow returned " + status);
  }
  const saved = await table.update({snapshot:next,checked_at:new Date().toISOString(),response_code:status}).eq("id",1);
  if (saved.error) throw saved.error;
  return Response.json({submitted:urlList.length,status,failed},{status:failed ? 502 : 200});
}
