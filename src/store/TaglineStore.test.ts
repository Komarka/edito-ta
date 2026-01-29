import { describe, it, expect, beforeEach } from 'vitest';
import { TaglineStore } from './TaglineStore';

describe('TaglineStore', () => {
  let store: TaglineStore;

  beforeEach(() => {
    store = new TaglineStore();
  });

  it('should initialize with default tags', () => {
    expect(store.tags).toHaveLength(3);
    expect(store.tags[0].label).toBe('same day delivery');
  });

  it('should add a new tag', () => {
    store.addTag({ label: 'new tag', link: 'http://test.com' });
    expect(store.tags).toHaveLength(4);
    expect(store.tags[3].label).toBe('new tag');
    expect(store.tags[3].id).toBeDefined();
    expect(store.activeView).toBe('main');
  });

  it('should update an existing tag', () => {
    const id = store.tags[0].id;
    store.updateTag(id, { label: 'updated label' });
    expect(store.tags[0].label).toBe('updated label');
    expect(store.activeView).toBe('main');
  });

  it('should delete a tag', () => {
    const id = store.tags[0].id;
    store.deleteTag(id);
    expect(store.tags).toHaveLength(2);
    expect(store.tags.find(t => t.id === id)).toBeUndefined();
  });

  it('should move a tag', () => {
    const firstTag = store.tags[0];
    const secondTag = store.tags[1];
    store.moveTag(0, 1);
    expect(store.tags[0]).toEqual(secondTag);
    expect(store.tags[1]).toEqual(firstTag);
  });

  it('should update settings', () => {
    store.updateSettings({ size: 'XL', color: 'red' } as any);
    expect(store.settings.size).toBe('XL');
  });

  it('should toggle settings visibility', () => {
    store.toggleSettings(false);
    expect(store.isSettingsOpen).toBe(false);
    store.toggleSettings(true);
    expect(store.isSettingsOpen).toBe(true);
  });

  it('should set the active view', () => {
    store.setView('styles');
    expect(store.activeView).toBe('styles');
  });
});
