import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { CANDIDATE_INFO, CERTIFICATES } from '../data/portfolioData';
import { CARD_DETAILS } from '../data/cardDetails';
import { CERTIFICATE_WHEEL_ITEMS } from '../data/certificateWheelData';
import { BLOG_POSTS } from '../data/blogData';

describe('Portfolio Core Data Integrity', () => {
  it('validates WhatsApp Click-to-Chat API format uses numerical international format', () => {
    // WhatsApp Click-to-Chat must use https://wa.me/<number> without '+' or alphanumeric usernames
    expect(CANDIDATE_INFO.whatsapp).toMatch(/^https:\/\/wa\.me\/\d{10,15}$/);
    expect(CANDIDATE_INFO.whatsapp).toBe('https://wa.me/8801763609992');
  });

  it('validates primary contact email format', () => {
    expect(CANDIDATE_INFO.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(CANDIDATE_INFO.email).toBe('safinhassan164@gmail.com');
  });

  it('validates social touchpoint URLs are secure HTTPS', () => {
    expect(CANDIDATE_INFO.github).toMatch(/^https:\/\/github\.com\//);
    expect(CANDIDATE_INFO.linkedin).toMatch(/^https:\/\/linkedin\.com\//);
    expect(CANDIDATE_INFO.medium).toMatch(/^https:\/\/medium\.com\//);
    expect(CANDIDATE_INFO.fiverr).toMatch(/^https:\/\/fiverr\.com\//);
  });

  it('validates all card dossier details conform to CardDetail interface', () => {
    const keys = Object.keys(CARD_DETAILS);
    expect(keys.length).toBeGreaterThan(10);

    for (const key of keys) {
      const card = CARD_DETAILS[key];
      expect(card.id).toBe(key);
      expect(card.title).toBeTruthy();
      expect(card.category).toBeTruthy();
      expect(card.badge).toBeTruthy();
      expect(Array.isArray(card.tags)).toBe(true);
      expect(Array.isArray(card.metrics)).toBe(true);
      expect(Array.isArray(card.highlights)).toBe(true);
    }
  });

  it('validates all CERTIFICATE_WHEEL_ITEMS have unique IDs, existing assets, and valid detailIds', () => {
    const ids = new Set<string>();

    for (const item of CERTIFICATE_WHEEL_ITEMS) {
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.title).toBeTruthy();
      expect(item.issuer).toBeTruthy();
      expect(item.src).toBeTruthy();

      const assetPath = path.resolve(process.cwd(), 'public', item.src.replace(/^\//, ''));
      expect(fs.existsSync(assetPath), `Missing certificate asset: ${assetPath}`).toBe(true);

      if (item.detailId) {
        expect(CARD_DETAILS[item.detailId], `Missing CARD_DETAILS entry: ${item.detailId}`).toBeDefined();
      }
    }
  });

  it('validates all CERTIFICATES entries have unique IDs and valid detailIds', () => {
    const ids = new Set<string>();

    for (const cert of CERTIFICATES) {
      expect(ids.has(cert.id)).toBe(false);
      ids.add(cert.id);
      expect(CARD_DETAILS[cert.detailId], `Missing CARD_DETAILS entry: ${cert.detailId}`).toBeDefined();
    }
  });

  it('validates all BLOG_POSTS entries have unique IDs, LinkedIn URLs, and existing local images', () => {
    expect(BLOG_POSTS.length).toBe(4);
    const ids = new Set<string>();

    for (const post of BLOG_POSTS) {
      expect(ids.has(post.id)).toBe(false);
      ids.add(post.id);
      expect(post.title).toBeTruthy();
      expect(post.caption).toBeTruthy();
      expect(post.date).toBeTruthy();
      expect(post.linkedinUrl).toMatch(/^https:\/\/www\.linkedin\.com\//);
      expect(post.images.length).toBeGreaterThanOrEqual(1);

      for (const img of post.images) {
        const assetPath = path.resolve(process.cwd(), 'public', img.src.replace(/^\//, ''));
        expect(fs.existsSync(assetPath), `Missing blog image asset: ${assetPath}`).toBe(true);
      }
    }
  });
});
