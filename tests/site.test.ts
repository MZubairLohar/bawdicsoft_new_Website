import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import test from "node:test";
import { caseStudies } from "../src/content/case-studies.ts";
import { projects } from "../src/content/projects.ts";
import { disciplines, servicePath, services } from "../src/content/services.ts";
import { matchKind, matchServices } from "../src/lib/matchServices.ts";
import { clean, emailError, linkedinError, phoneError, resumeError } from "../src/lib/validation.ts";

const nextConfig = createRequire(import.meta.url)("../next.config.js");

const pages = new Set([
  "/",
  "/services",
  "/portfolio",
  "/casestudies",
  "/about-us",
  "/careers",
  "/contact-us",
  "/blogs",
  ...services.map(servicePath),
  ...projects.map((project) => `/portfolio/${project.slug}`),
  ...caseStudies.map((study) => `/casestudies/${study.slug}`),
]);

test("each service page has complete content", () => {
  assert.equal(services.length, 12);
  for (const service of services) {
    assert.ok(service.applications.length >= 4 && service.problems.length >= 3 && service.approach.length >= 4 && service.faqs.length >= 4, service.slug);
    assert.ok(service.metaDescription.length <= 175, `${service.slug} description is too long`);
  }
});

test("links between content point to pages that exist", () => {
  const slugs = new Set(projects.map((project) => project.slug));
  for (const service of services) for (const slug of service.related) assert.ok(slugs.has(slug), `${service.slug} -> ${slug}`);
  for (const discipline of disciplines) for (const slug of discipline.projects) assert.ok(slugs.has(slug), `${discipline.id} -> ${slug}`);
  for (const item of [...projects, ...caseStudies]) assert.ok(pages.has(item.service.href), `${item.slug} -> ${item.service.href}`);
});

test("project images exist", () => {
  for (const project of projects) {
    for (const image of [project.image, project.detailImage, project.mobileImage]) {
      if (image) assert.ok(existsSync(new URL(`../public${image}`, import.meta.url)), image);
    }
  }
});

test("old addresses redirect permanently to pages that exist", async () => {
  for (const redirect of await nextConfig.redirects()) {
    assert.equal(redirect.permanent, true, redirect.source);
    assert.ok(pages.has(redirect.destination.replace("/:slug", "")), `${redirect.source} -> ${redirect.destination}`);
  }
});

test("form rules accept real answers and refuse broken ones", () => {
  assert.equal(emailError("name@company.co.uk"), "");
  assert.notEqual(emailError("name@company"), "");
  assert.equal(phoneError(""), "");
  assert.notEqual(phoneError("", true), "");
  assert.equal(phoneError("+92 (317) 886-6631"), "");
  assert.notEqual(phoneError("call me"), "");
  assert.equal(linkedinError("linkedin.com/in/someone"), "");
  assert.notEqual(linkedinError("https://linkedin.com.example.org/in/x"), "");
  assert.equal(clean("  a\u0000b  ", 10), "ab");
  assert.equal(resumeError({ name: "CV.PDF", size: 1000 }, [".pdf"], 4096), "");
  assert.notEqual(resumeError({ name: "cv.exe", size: 1000 }, [".pdf"], 4096), "");
  assert.notEqual(resumeError({ name: "cv.pdf", size: 9999 }, [".pdf"], 4096), "");
});

test("ideas are matched to services that exist", () => {
  const known = new Set(services.map((service) => service.slug));
  assert.deepEqual(matchServices("hello there"), []);
  assert.equal(matchServices("a gold-backed token with staking")[0], "token");
  assert.ok(matchServices("an app that lets clinics take bookings").every((slug) => known.has(slug)));
  assert.ok(matchServices("an app that lets clinics take bookings").includes("mobile"));
  assert.equal(matchKind("replace our spreadsheets with a dashboard"), "Web application");
  assert.equal(matchKind("a chatbot for WhatsApp"), "AI or automation");
  assert.equal(matchKind("hello"), "");
});
