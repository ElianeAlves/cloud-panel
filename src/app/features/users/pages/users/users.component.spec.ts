import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersComponent } from './users.component';

describe('UsersComponent', () => {
  let fixture: ComponentFixture<UsersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersComponent);
    fixture.detectChanges();
  });

  it('should render user access and mocked members', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Usuários');
    expect(text).toContain('Ana Martins');
  });
});
