import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMITTEES,
  EXTERNAL_LINKS,
  FAQ_ITEMS,
  HERO_PILLS,
  NAV_LINKS,
  TEAM_MEMBERS,
  getBrochureSlides,
} from './summitData.ts';

describe('The Global Diplomatic Summit Data & Logic', () => {
  it('contains exact navigation links matching the reference HTML', () => {
    assert.equal(NAV_LINKS.length, 6);
    assert.deepEqual(
      NAV_LINKS.map((l) => l.label),
      ['Register', 'About', 'Workshop', 'Team', 'FAQs', 'Contact ↗']
    );
    assert.equal(NAV_LINKS[5].isCta, true);
  });

  it('contains exact committees and hero pills', () => {
    assert.deepEqual(COMMITTEES, ['UNHRC', 'UNW', 'UNGA']);
    assert.deepEqual(HERO_PILLS, [
      'Workshop • 14–15 Nov',
      'MUN • 28–29 Nov',
      'Global • Online',
    ]);
  });

  it('contains all 8 Secretariat team members with embedded photos', () => {
    assert.equal(TEAM_MEMBERS.length, 8);
    const names = TEAM_MEMBERS.map((m) => m.name);
    assert.deepEqual(names, [
      'Anupriya',
      'Sana',
      'Angel',
      'Tanishka',
      'Hadika',
      'Gurnoor',
      'Vibhooti',
      'Bhavya',
    ]);
    for (const member of TEAM_MEMBERS) {
      assert.ok(
        member.image.startsWith('data:image/jpeg;base64,'),
        `Expected valid base64 photo for ${member.name}`
      );
    }
  });

  it('contains all 6 FAQ items', () => {
    assert.equal(FAQ_ITEMS.length, 6);
    assert.ok(FAQ_ITEMS[0].question.includes('beginner'));
    assert.ok(FAQ_ITEMS[3].answer.includes('₹99'));
  });

  it('generates 12 valid brochure slides with non-empty data URIs', () => {
    const slides = getBrochureSlides();
    assert.equal(slides.length, 12);
    assert.ok(
      slides[0].imageSrc.startsWith('data:image/'),
      'Page 1 should use the extracted brochure cover image'
    );
    for (let i = 1; i < slides.length; i++) {
      assert.ok(
        slides[i].imageSrc.startsWith('data:image/svg+xml;utf8,'),
        `Page ${i + 1} should have a valid SVG data URI`
      );
    }
  });

  it('has valid external contact and registration links', () => {
    assert.ok(EXTERNAL_LINKS.whatsapp.includes('918602944347'));
    assert.ok(EXTERNAL_LINKS.discord.includes('discord.gg/GjApfSubU'));
    assert.ok(EXTERNAL_LINKS.registrationForm.includes('docs.google.com/forms'));
  });
});
