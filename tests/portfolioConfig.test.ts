import assert from 'node:assert/strict';
import test from 'node:test';
import { PORTFOLIO_CONFIG } from '../src/config/portfolioData.ts';

test('centralized profile preserves verified identity without fabricated links', () => {
  assert.equal(PORTFOLIO_CONFIG.profile.fullName, 'Ch. Sai Prakash');
  assert.equal(PORTFOLIO_CONFIG.profile.monogram, 'SP');
  assert.equal(PORTFOLIO_CONFIG.profile.organization, 'Tata Consultancy Services (TCS)');
  assert.equal(PORTFOLIO_CONFIG.profile.tagline, 'Engineering Intelligence. Building Impact.');
  assert.equal(PORTFOLIO_CONFIG.profile.links.resumePdfUrl, null);
});

test('custom freelancing configuration defines structured services and workflow', () => {
  assert.equal(PORTFOLIO_CONFIG.freelancing.services.length, 4);
  assert.equal(PORTFOLIO_CONFIG.freelancing.workflow.length, 4);
  for (const service of PORTFOLIO_CONFIG.freelancing.services) {
    assert.ok(service.deliverables.length >= 3);
    assert.ok(service.technologies.length >= 3);
  }
});

test('all five required featured projects are present without invented URLs', () => {
  assert.equal(PORTFOLIO_CONFIG.projects.length, 5);
  const titles = PORTFOLIO_CONFIG.projects.map((p) => p.title);
  assert.ok(titles.some((t) => t.includes('Clinical Guidelines Q&A Assistant using RAG')));
  assert.ok(titles.some((t) => t.includes('Encrypted Network Traffic Classification')));
  assert.ok(titles.some((t) => t.includes('Keystroke Dynamics Authentication')));
  assert.ok(titles.some((t) => t.includes('Toxic Comments Detection')));
  assert.ok(titles.some((t) => t.includes('Brain Tumor Classification')));

  for (const project of PORTFOLIO_CONFIG.projects) {
    assert.equal(project.githubUrl, null);
    assert.equal(project.liveDemoUrl, null);
    assert.ok(project.architectureStages.length >= 4);
  }
});

test('skills clearly distinguish demonstrated vs learning without percentages', () => {
  const allSkills = PORTFOLIO_CONFIG.skillCategories.flatMap((c) => c.skills);
  assert.ok(allSkills.some((s) => s.status === 'demonstrated'));
  assert.ok(allSkills.some((s) => s.status === 'learning'));
  for (const skill of allSkills) {
    assert.ok(skill.status === 'demonstrated' || skill.status === 'learning');
  }
});

test('ongoing M.Tech research explicitly avoids claiming publication', () => {
  assert.ok(PORTFOLIO_CONFIG.research.title.includes('Hybrid CNN-Transformer'));
  assert.match(PORTFOLIO_CONFIG.research.publicationStatus, /unpublished|work in progress/i);
});
