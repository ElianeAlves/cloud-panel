import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatabasesComponent } from './databases.component';

describe('DatabasesComponent', () => {
  let fixture: ComponentFixture<DatabasesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatabasesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DatabasesComponent);
    fixture.detectChanges();
  });

  it('should render database overview and mocked instances', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Bancos de dados');
    expect(text).toContain('production-main');
  });
});
