import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildYoutubeEmbedUrl, PRODUCT_VIDEOS } from '../data/productVideos';

test('product video catalog uses valid YouTube IDs, privacy-enhanced embeds, and existing WebP posters', () => {
  const entries = Object.values(PRODUCT_VIDEOS);
  assert.equal(entries.length, 5);
  assert.equal(PRODUCT_VIDEOS.paperTrading.youtubeId, '9bkf67jZbSY');
  assert.equal(PRODUCT_VIDEOS.stockScreener.youtubeId, '9KhbqvdVNto');
  assert.equal(PRODUCT_VIDEOS.stockAnalysis.youtubeId, 'ZYngtB3gCIQ');
  assert.equal(PRODUCT_VIDEOS.chartPatterns.youtubeId, 'eLkp3I1JBLc');
  assert.equal(PRODUCT_VIDEOS.studyWorkbooks.youtubeId, 'VEk681tfw4c');

  for (const video of entries) {
    const embedUrl = buildYoutubeEmbedUrl(video.youtubeId, true);
    assert.ok(embedUrl.startsWith('https://www.youtube-nocookie.com/embed/'));
    assert.ok(embedUrl.includes(video.youtubeId));
    assert.ok(embedUrl.includes('autoplay=1'));
    assert.ok(embedUrl.includes('rel=0'));
    assert.ok(video.chapters.length >= 4);

    const posterDiskPath = path.resolve(process.cwd(), 'public', video.posterSrc.replace(/^\//, ''));
    assert.ok(fs.existsSync(posterDiskPath), `Missing poster asset: ${posterDiskPath}`);
  }
});
