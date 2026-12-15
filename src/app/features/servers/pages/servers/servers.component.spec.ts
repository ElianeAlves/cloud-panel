import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServersComponent } from './servers.component';

describe('ServersComponent', () => {
  let fixture: ComponentFixture<ServersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ServersComponent);
    fixture.detectChanges();
  });

  it('should render server overview and mocked instances', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Servidores');
    expect(text).toContain('web-server-01');
  });
});
