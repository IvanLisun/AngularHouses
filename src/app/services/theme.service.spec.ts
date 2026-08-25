import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';
import { describe, it, beforeEach, expect } from 'vitest';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
