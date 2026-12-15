import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettingsComponent } from './settings.component';

describe('SettingsComponent', () => {
  let fixture: ComponentFixture<SettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SettingsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsComponent);
    fixture.detectChanges();
  });

  it('should render configuration groups and mocked values', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Configurações');
    expect(text).toContain('Cloud Panel Demo');
  });
});
