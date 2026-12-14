import { describe, expect, it } from 'vitest';
import { ALL_NODES } from '../curriculum';
import { ATLAS_STRUCTURE_CATALOG, formatStructureDisplayName } from '../curriculum/atlasStructureDetails';
import { STRUCTURE_DETAILS_BY_ID } from '../curriculum/structureDetailsCatalog';

describe('anatomy link integrity', () => {
  it('uses en.wikipedia.org URLs only for all curated and atlas catalog entries', () => {
    for (const details of [
      ...Object.values(STRUCTURE_DETAILS_BY_ID),
      ...Object.values(ATLAS_STRUCTURE_CATALOG),
    ]) {
      expect(details.wikipediaUrl).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\/[^#]+$/);
      expect(details.wikipediaUrl).not.toContain(' ');
    }
  });

  it('requires definitions for all curated and atlas catalog entries', () => {
    for (const [id, details] of [
      ...Object.entries(STRUCTURE_DETAILS_BY_ID),
      ...Object.entries(ATLAS_STRUCTURE_CATALOG),
    ]) {
      expect(details.definition.length, id).toBeGreaterThan(20);
      expect(details.definition, id).not.toMatch(/Reference detail|Reference structure|module tab/i);
    }
  });

  it('gives every node in ALL_NODES a real Wikipedia-sourced description and link (no placeholders)', () => {
    expect(ALL_NODES.length).toBeGreaterThan(400);
    for (const node of ALL_NODES) {
      expect(node.details.definition.length, node.id).toBeGreaterThan(20);
      expect(node.details.definition, node.id).not.toMatch(
        /Reference detail|Reference structure|module tab|in the human musculoskeletal system\./i,
      );
      expect(node.details.wikipediaUrl, node.id).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\/[^#]+$/);
      expect(node.details.wikipediaUrl, node.id).not.toBe(
        'https://en.wikipedia.org/wiki/Human_musculoskeletal_system',
      );
    }
  });

  it('formats raw Z-Anatomy display names cleanly', () => {
    expect(formatStructureDisplayName('Abductor digiti minimi of foot.r')).toBe(
      'Abductor digiti minimi of foot',
    );
    expect(formatStructureDisplayName('Deep head of prontaor teres muscle.r')).toBe(
      'Deep head of pronator teres muscle',
    );
    expect(formatStructureDisplayName('LAcrimal bone.r')).toBe('Lacrimal bone');
    expect(formatStructureDisplayName('Internal intercosatlis muscles.r')).toBe(
      'Internal intercostal muscles',
    );
    expect(formatStructureDisplayName('dorsal interossei muscles of hand.r')).toBe(
      'Dorsal interossei muscles of hand',
    );
    expect(formatStructureDisplayName('Bucinator')).toBe('Buccinator');
    expect(formatStructureDisplayName('Depressor labii superioris')).toBe(
      'Depressor labii inferioris',
    );
  });

  // Ratchet: "triceps surae" is the combined group (gastrocnemius + soleus),
  // never a synonym for a single muscle. It may appear in a definition that
  // describes the grouping, but must not stand as a muscle's own name or alias.
  it('never labels a single muscle "triceps surae"', () => {
    for (const [id, details] of Object.entries(STRUCTURE_DETAILS_BY_ID)) {
      expect(details.latinName?.toLowerCase() ?? '', id).not.toContain('triceps surae');
      for (const alias of details.colloquialNames ?? []) {
        expect(alias.toLowerCase(), `${id} alias`).not.toBe('triceps surae');
      }
    }
    expect(STRUCTURE_DETAILS_BY_ID.muscle_gastrocnemius.latinName).toBe(
      'Musculus gastrocnemius',
    );
  });

  // Ratchet: the lateral (acromial) deltoid caps the acromion and forms the
  // widest point of the shoulder. "Forward of the acromion" is the anterior
  // (clavicular) head's landmark — it must not describe the lateral head.
  it('does not give the lateral deltoid an anterior-deltoid landmark', () => {
    const lateral = STRUCTURE_DETAILS_BY_ID.muscle_deltoid_lateral.definition.toLowerCase();
    expect(lateral).not.toContain('forward of the acromion');
    expect(lateral).toContain('acromion');
  });
});
