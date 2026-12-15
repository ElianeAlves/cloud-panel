import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonitoringComponent } from './monitoring.component';

describe('MonitoringComponent', () => {
  let fixture: ComponentFixture<MonitoringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitoringComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitoringComponent);
    fixture.detectChanges();
  });

  it('should render monitoring charts and mocked alerts', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Monitoramento');
    expect(text).toContain('Uso elevado de CPU');
  });
});
