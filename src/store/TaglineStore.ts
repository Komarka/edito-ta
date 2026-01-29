import { makeAutoObservable } from 'mobx';

export type TagSize = 'XS' | 'S' | 'M' | 'L' | 'XL';
export type TagRadius = 0 | 4 | 8 | 12 | 100;
export type TagStyleVariant = 'default' | 'outline' | 'soft' | 'ghost';
export type TagAlignment = 'left' | 'center' | 'right';

export interface TagItem {
  id: string;
  label: string;
  link: string;
}

export interface TaglineSettings {
  style: TagStyleVariant;
  size: TagSize;
  radius: TagRadius;
  alignment: TagAlignment;
}

export type EditorView = 'main' | 'create' | 'edit' | 'styles';

export class TaglineStore {
  tags: TagItem[] = [
    { id: '1', label: 'same day delivery', link: '' },
    { id: '2', label: 'economical shipping', link: '' },
    { id: '3', label: 'all regions', link: '' },
  ];

  settings: TaglineSettings = {
    style: 'default',
    size: 'M',
    radius: 8,
    alignment: 'center',
  };

  activeView: EditorView = 'main';
  editingTagId: string | null = null;
  isSettingsOpen: boolean = true;

  constructor() {
    makeAutoObservable(this);
  }

  toggleSettings(isOpen: boolean) {
    this.isSettingsOpen = isOpen;
  }

  setView(view: EditorView) {
    this.activeView = view;
  }

  addTag(tag: Omit<TagItem, 'id'>) {
    const newTag = { ...tag, id: crypto.randomUUID() };
    this.tags.push(newTag);
    this.saveData();
    this.setView('main');
  }

  updateTag(id: string, updates: Partial<Omit<TagItem, 'id'>>) {
    const tag = this.tags.find(t => t.id === id);
    if (tag) {
      Object.assign(tag, updates);
      this.saveData();
      this.setView('main');
      this.editingTagId = null;
    }
  }

  deleteTag(id: string) {
    this.tags = this.tags.filter(t => t.id !== id);
    this.saveData();
  }

  moveTag(dragIndex: number, hoverIndex: number) {
    const dragTag = this.tags[dragIndex];
    if (dragTag) {
      const newTags = [...this.tags];
      newTags.splice(dragIndex, 1);
      newTags.splice(hoverIndex, 0, dragTag);
      this.tags = newTags;
      this.saveData();
    }
  }

  startEditingTag(id: string) {
    this.editingTagId = id;
    this.setView('edit');
  }

  updateSettings(updates: Partial<TaglineSettings>) {
    Object.assign(this.settings, updates);
    this.saveData();
  }

  goBack() {
    if (['create', 'edit', 'styles'].includes(this.activeView)) {
      this.setView('main');
      this.editingTagId = null;
    }
  }

  saveData() {
    console.log('POST http://api/tagline', JSON.stringify({
      tags: this.tags,
      settings: this.settings
    }, null, 2));
  }

  get currentEditingTag() {
    return this.tags.find(t => t.id === this.editingTagId);
  }
}

export const taglineStore = new TaglineStore();
